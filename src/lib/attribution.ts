"use client";

export type Attribution = Partial<
  Record<
    | "utm_source"
    | "utm_medium"
    | "utm_campaign"
    | "utm_content"
    | "utm_term"
    | "yclid"
    | "referrer",
    string
  >
>;

const ALLOWED_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "yclid",
] as const;

let attribution: Attribution = {};

const clean = (value: string) => value.trim().slice(0, 200);

export function captureAttribution(): void {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const next: Attribution = { ...attribution };

  for (const key of ALLOWED_KEYS) {
    const value = params.get(key);
    if (value) {
      next[key] = clean(value);
    }
  }

  if (!next.referrer && document.referrer) {
    next.referrer = clean(document.referrer);
  }

  attribution = next;
}

export function getAttribution(): Attribution {
  return attribution;
}
