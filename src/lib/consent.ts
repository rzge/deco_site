"use client";

import {
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
} from "./consent-config";

export { CONSENT_STORAGE_KEY, CONSENT_VERSION } from "./consent-config";

export type ConsentState = {
  necessary: true;
  analytics: boolean;
  ads: boolean;
  version: string;
  timestamp: string;
};

export type ConsentChoice = Pick<ConsentState, "analytics" | "ads">;

export const CONSENT_EVENT = "decobrass:consent-changed";
export const OPEN_SETTINGS_EVENT = "decobrass:open-cookie-settings";

export function readConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.ads !== "boolean"
    ) {
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      ads: parsed.ads,
      version: CONSENT_VERSION,
      timestamp:
        typeof parsed.timestamp === "string"
          ? parsed.timestamp
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice): ConsentState {
  const state: ConsentState = {
    necessary: true,
    analytics: choice.analytics,
    ads: choice.ads,
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Хранилище может быть недоступно в приватном режиме. Выбор всё равно
    // применится на текущей странице до перезагрузки.
  }
  window.dispatchEvent(
    new CustomEvent<ConsentState>(CONSENT_EVENT, { detail: state }),
  );
  return state;
}

export function hasAnalyticsConsent(): boolean {
  return readConsent()?.analytics === true;
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
