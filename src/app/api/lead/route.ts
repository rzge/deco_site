import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CONSENT_VERSION } from "@/lib/consent-config";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";

const ALLOWED_UTM = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "yclid",
] as const;

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MIN_FORM_FILL_MS = 500;

type FieldErrors = Partial<
  Record<"name" | "phone" | "email" | "comment" | "consent", string>
>;

type Lead = {
  id: string;
  createdAt: string;
  source: string;
  pageUrl: string;
  referrer?: string;
  name: string;
  phone: string;
  email?: string;
  comment?: string;
  consent: {
    given: true;
    version: string;
    givenAt: string;
  };
  utm?: Record<string, string>;
};

type RateLimitStore = Map<string, number[]>;

const globalForRateLimit = globalThis as typeof globalThis & {
  __decobrassLeadRateLimit?: RateLimitStore;
};

const rateLimitStore: RateLimitStore =
  globalForRateLimit.__decobrassLeadRateLimit ??
  (globalForRateLimit.__decobrassLeadRateLimit = new Map<string, number[]>());

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function cleanMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, maxLength);
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function rateLimitKey(request: Request): string {
  return crypto
    .createHash("sha256")
    .update(
      `${clientIp(request)}|${process.env.RATE_LIMIT_SALT ?? "decobrass"}`,
    )
    .digest("hex");
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_WINDOW_MS,
  );
  timestamps.push(now);
  rateLimitStore.set(key, timestamps);

  if (rateLimitStore.size > 2000) {
    for (const [storedKey, storedTimestamps] of rateLimitStore) {
      if (
        storedTimestamps.length === 0 ||
        now - storedTimestamps[storedTimestamps.length - 1] > RATE_WINDOW_MS
      ) {
        rateLimitStore.delete(storedKey);
      }
    }
  }

  return timestamps.length > RATE_LIMIT;
}

function isValidPhone(phone: string): boolean {
  if (!/^[+\d\s().-]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function parseUtm(value: unknown): Record<string, string> | undefined {
  if (!value || typeof value !== "object") return undefined;
  const source = value as Record<string, unknown>;
  const result: Record<string, string> = {};
  for (const key of ALLOWED_UTM) {
    const cleaned = clean(source[key], 200);
    if (cleaned) result[key] = cleaned;
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

function parseSource(value: unknown): string {
  return clean(value, 60) || "website";
}

function parsePageUrl(value: unknown): string {
  const candidate = clean(value, 300);
  if (!candidate.startsWith("/") || candidate.startsWith("//")) return "/";
  return candidate;
}

function sentEmail(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      (process.env.LEAD_NOTIFY_EMAIL || process.env.SMTP_USER) &&
      (process.env.SMTP_USER || process.env.SMTP_FROM),
  );
}

function sentCrm(): boolean {
  return Boolean(process.env.CRM_WEBHOOK_URL);
}

function formatLead(lead: Lead): string {
  const lines = [
    `Новая заявка с сайта Decobrass`,
    "",
    `ID: ${lead.id}`,
    `Дата: ${lead.createdAt}`,
    `Источник: ${lead.source}`,
    `Страница: ${lead.pageUrl}`,
    `Имя: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    `Email: ${lead.email || "не указан"}`,
    `Задача: ${lead.comment || "не указана"}`,
    `Согласие: да, версия ${lead.consent.version}, ${lead.consent.givenAt}`,
  ];

  if (lead.referrer) lines.push(`Referrer: ${lead.referrer}`);
  if (lead.utm) {
    lines.push(
      `UTM: ${Object.entries(lead.utm)
        .map(([key, value]) => `${key}=${value}`)
        .join(", ")}`,
    );
  }

  return lines.join("\n");
}

async function sendEmail(lead: Lead): Promise<void> {
  const host = process.env.SMTP_HOST;
  const port = Number.parseInt(process.env.SMTP_PORT ?? "465", 10);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM || user;
  const to = process.env.LEAD_NOTIFY_EMAIL || user;

  if (!host || !from || !to || !Number.isFinite(port)) {
    throw new Error("SMTP is not configured completely");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: user && pass ? { user, pass } : undefined,
  });

  await transporter.sendMail({
    from,
    to,
    subject: `Новая заявка с сайта Decobrass: ${lead.name}`,
    replyTo: lead.email || undefined,
    text: formatLead(lead),
  });
}

async function sendCrm(lead: Lead): Promise<void> {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) throw new Error("CRM webhook is not configured");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": "Decobrass-Site/1.0",
  };

  if (process.env.CRM_WEBHOOK_TOKEN) {
    headers.Authorization = `Bearer ${process.env.CRM_WEBHOOK_TOKEN}`;
  }

  const response = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({
      event: "lead.created",
      site: new URL(siteConfig.url).host,
      lead,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`CRM webhook returned HTTP ${response.status}`);
  }
}

async function storeLocally(lead: Lead): Promise<void> {
  const dataDir = path.join(process.cwd(), ".data");
  await fs.mkdir(dataDir, { recursive: true });
  await fs.appendFile(
    path.join(dataDir, "leads.ndjson"),
    `${JSON.stringify(lead)}\n`,
    { encoding: "utf8", mode: 0o600 },
  );
}

function success(leadId: string, status = 200) {
  return NextResponse.json(
    { ok: true, leadId },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > 50_000) {
    return NextResponse.json(
      { ok: false, message: "Слишком большой объём данных." },
      { status: 413, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (isRateLimited(rateLimitKey(request))) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Слишком много заявок подряд. Попробуйте ещё раз через несколько минут или позвоните нам.",
      },
      {
        status: 429,
        headers: { "Cache-Control": "no-store", "Retry-After": "600" },
      },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid body");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Некорректный формат запроса." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  // Скрытое поле-ловушка: человек его не видит и не заполняет.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return success("accepted");
  }

  const startedAt = Number(body.startedAt);
  if (
    !Number.isFinite(startedAt) ||
    startedAt <= 0 ||
    Date.now() - startedAt < MIN_FORM_FILL_MS
  ) {
    return NextResponse.json(
      {
        ok: false,
        message: "Не удалось отправить заявку. Обновите страницу и попробуйте ещё раз.",
      },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 120);
  const comment = cleanMultiline(body.comment, 2000);
  const consentGiven = body.consent === true;

  const errors: FieldErrors = {};
  if (name.length < 2) errors.name = "Укажите имя — минимум 2 символа.";
  if (!phone) {
    errors.phone = "Укажите телефон для связи.";
  } else if (!isValidPhone(phone)) {
    errors.phone = "Проверьте номер телефона.";
  }
  if (email && !isValidEmail(email)) {
    errors.email = "Проверьте адрес электронной почты.";
  }
  if (!consentGiven) {
    errors.consent = "Без согласия на обработку данных мы не сможем принять заявку.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Проверьте поля формы.",
        errors,
      },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const lead: Lead = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    source: parseSource(body.source),
    pageUrl: parsePageUrl(body.pageUrl),
    referrer: clean(body.referrer, 500) || undefined,
    name,
    phone,
    email: email || undefined,
    comment: comment || undefined,
    consent: {
      given: true,
      version: CONSENT_VERSION,
      givenAt: new Date().toISOString(),
    },
    utm: parseUtm(body.utm),
  };

  const emailConfigured = sentEmail();
  const crmConfigured = sentCrm();
  const devStoreEnabled = process.env.LEAD_DEV_STORE === "1";

  if (!emailConfigured && !crmConfigured) {
    if (!devStoreEnabled) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Приём заявок временно недоступен. Позвоните нам или напишите на почту.",
        },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }

    try {
      await storeLocally(lead);
      console.info("Lead stored locally in development mode", {
        leadId: lead.id,
        source: lead.source,
      });
      return success(lead.id);
    } catch (error) {
      console.error("Failed to store lead locally", {
        error: error instanceof Error ? error.message : "unknown",
      });
      return NextResponse.json(
        {
          ok: false,
          message:
            "Не удалось сохранить заявку. Позвоните нам или напишите на почту.",
        },
        { status: 500, headers: { "Cache-Control": "no-store" } },
      );
    }
  }

  const deliveries: Promise<void>[] = [];
  if (emailConfigured) deliveries.push(sendEmail(lead));
  if (crmConfigured) deliveries.push(sendCrm(lead));

  const results = await Promise.allSettled(deliveries);
  const delivered = results.some((result) => result.status === "fulfilled");

  if (!delivered) {
    console.error("Lead delivery failed", {
      leadId: lead.id,
      channels: results.map((result) => result.status),
    });
    return NextResponse.json(
      {
        ok: false,
        message:
          "Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.",
      },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }

  return success(lead.id);
}
