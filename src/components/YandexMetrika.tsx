"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  disableMetrika,
  initMetrika,
  trackGoal,
  trackHit,
  type GoalName,
} from "@/lib/analytics";
import {
  CONSENT_EVENT,
  readConsent,
  type ConsentState,
} from "@/lib/consent";

const GOAL_NAMES = new Set<GoalName>([
  "phone_click",
  "email_click",
  "telegram_click",
  "vk_click",
  "presentation_download",
  "form_start",
  "lead_submit",
]);

export function YandexMetrika() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);
  const initialized = useRef(false);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const sync = () => setAllowed(readConsent()?.analytics === true);
    sync();

    const onConsent = (event: Event) => {
      const custom = event as CustomEvent<ConsentState>;
      setAllowed(custom.detail?.analytics === true);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key?.startsWith("decobrass-cookie-consent")) sync();
    };

    window.addEventListener(CONSENT_EVENT, onConsent);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (allowed && !initialized.current) {
      initMetrika();
      initialized.current = true;
      lastPath.current = pathname;
    }
    if (!allowed && initialized.current) {
      disableMetrika();
      initialized.current = false;
      lastPath.current = null;
    }
  }, [allowed, pathname]);

  useEffect(() => {
    if (!allowed || !initialized.current) return;
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackHit();
  }, [allowed, pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a");
      if (!anchor) return;

      const explicit = anchor.getAttribute("data-goal");
      if (explicit && GOAL_NAMES.has(explicit as GoalName)) {
        trackGoal(explicit as GoalName);
        return;
      }

      const href = anchor.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackGoal("phone_click");
      if (href.startsWith("mailto:")) trackGoal("email_click");
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
