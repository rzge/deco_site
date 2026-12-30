"use client";

import { hasAnalyticsConsent } from "./consent";
import { yandexMetrikaId } from "./site";

type YmFunction = ((...args: unknown[]) => void) & {
  a?: unknown[];
  l?: number;
};

declare global {
  interface Window {
    ym?: YmFunction;
  }
}

export type GoalName =
  | "phone_click"
  | "email_click"
  | "telegram_click"
  | "vk_click"
  | "presentation_download"
  | "form_start"
  | "lead_submit";

function ensureQueue(): YmFunction | null {
  if (typeof window === "undefined") return null;
  if (!window.ym) {
    const queue = ((...args: unknown[]) => {
      queue.a = queue.a ?? [];
      queue.a.push(args);
    }) as YmFunction;
    queue.l = Date.now();
    window.ym = queue;
  }
  return window.ym;
}

export function initMetrika(): void {
  if (typeof window === "undefined" || !yandexMetrikaId) return;
  const ym = ensureQueue();
  if (!ym) return;

  ym(yandexMetrikaId, "init", {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    ecommerce: "dataLayer",
  });

  if (document.querySelector('script[data-decobrass-ym="true"]')) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://mc.yandex.ru/metrika/tag.js";
  script.dataset.decobrassYm = "true";
  document.head.appendChild(script);
}

export function trackGoal(
  goal: GoalName,
  params?: Record<string, unknown>,
): void {
  if (!hasAnalyticsConsent() || !yandexMetrikaId) return;
  const ym = ensureQueue();
  if (!ym) return;
  ym(yandexMetrikaId, "reachGoal", goal, params);
}

export function trackHit(): void {
  if (!hasAnalyticsConsent() || !yandexMetrikaId) return;
  const ym = ensureQueue();
  if (!ym) return;
  ym(yandexMetrikaId, "hit", window.location.href);
}

export function disableMetrika(): void {
  if (typeof window === "undefined" || !yandexMetrikaId) return;
  const ym = window.ym;
  if (ym) ym(yandexMetrikaId, "destroy");

  document
    .querySelectorAll('script[data-decobrass-ym="true"]')
    .forEach((node) => node.remove());

  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) => name.startsWith("_ym"));

  for (const name of cookieNames) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}; SameSite=Lax`;
  }
}
