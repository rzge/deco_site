"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  OPEN_SETTINGS_EVENT,
  readConsent,
  saveConsent,
  type ConsentState,
} from "@/lib/consent";
import { siteConfig } from "@/lib/site";

type Choice = { analytics: boolean; ads: boolean };

export function CookieBanner() {
  const [consent, setConsent] = useState<ConsentState | null | undefined>(
    undefined,
  );
  const [draft, setDraft] = useState<Choice>({
    analytics: false,
    ads: false,
  });
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setConsent(readConsent());

    const onOpen = () => {
      const current = readConsent();
      setDraft({
        analytics: current?.analytics ?? false,
        ads: current?.ads ?? false,
      });
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
    };

    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
  }, []);

  if (consent === undefined) return null;

  const choose = (choice: Choice) => {
    setConsent(saveConsent(choice));
    dialogRef.current?.close();
  };

  const openSettings = () => {
    const current = readConsent();
    setDraft({
      analytics: current?.analytics ?? false,
      ads: current?.ads ?? false,
    });
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  };

  return (
    <>
      {consent === null && (
        <section
          className="cookie-banner"
          aria-label="Настройки файлов cookie"
        >
          <div className="cookie-banner__text">
            <p className="cookie-banner__title">Мы используем файлы cookie</p>
            <p>
              Необходимые cookie обеспечивают работу сайта. Аналитические
              (Яндекс Метрика) и рекламные подключаются только после вашего
              согласия.{" "}
              <Link href={siteConfig.policyPath}>
                Политика обработки персональных данных
              </Link>
              {" · "}
              <Link href={siteConfig.cookiePath}>Подробнее</Link>
            </p>
          </div>
          <div className="cookie-banner__actions">
            <button
              type="button"
              className="btn btn--brass btn--small"
              onClick={() => choose({ analytics: true, ads: true })}
            >
              Принять все
            </button>
            <button
              type="button"
              className="btn btn--outline btn--small"
              onClick={() => choose({ analytics: false, ads: false })}
            >
              Только необходимые
            </button>
            <button
              type="button"
              className="cookie-banner__settings"
              onClick={openSettings}
            >
              Настроить
            </button>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        className="cookie-modal"
        aria-labelledby="cookie-settings-title"
      >
        <div className="cookie-modal__header">
          <div>
            <p className="eyebrow">Настройки</p>
            <h2 id="cookie-settings-title">Файлы cookie</h2>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label="Закрыть настройки cookie"
            onClick={() => dialogRef.current?.close()}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="cookie-modal__body">
          <p className="cookie-modal__intro">
            Выберите, какие категории cookie разрешить. Необходимые файлы
            cookie обеспечивают базовую работу сайта и всегда включены.
          </p>

          <div className="cookie-row">
            <div>
              <h3>Необходимые</h3>
              <p>
                Обеспечивают работу сайта, безопасность и запоминают ваш выбор
                по cookie.
              </p>
            </div>
            <span className="cookie-row__always">Всегда включены</span>
          </div>

          <div className="cookie-row">
            <div>
              <h3>Аналитические</h3>
              <p>
                Яндекс Метрика: статистика посещений и действий на сайте.
                Помогает улучшать разделы и оценивать рекламу.
              </p>
            </div>
            <label className="switch">
              <span className="sr-only">Аналитические cookie</span>
              <input
                type="checkbox"
                role="switch"
                checked={draft.analytics}
                onChange={(event) =>
                  setDraft((prev) => ({
                    ...prev,
                    analytics: event.target.checked,
                  }))
                }
              />
              <span className="switch__track" aria-hidden="true" />
            </label>
          </div>

          <div className="cookie-row">
            <div>
              <h3>Рекламные</h3>
              <p>
                Позволят оценивать эффективность рекламных кампаний и
                показывать релевантные объявления. Сейчас на сайте не
                активированы.
              </p>
            </div>
            <label className="switch">
              <span className="sr-only">Рекламные cookie</span>
              <input
                type="checkbox"
                role="switch"
                checked={draft.ads}
                onChange={(event) =>
                  setDraft((prev) => ({ ...prev, ads: event.target.checked }))
                }
              />
              <span className="switch__track" aria-hidden="true" />
            </label>
          </div>
        </div>

        <div className="cookie-modal__actions">
          <button
            type="button"
            className="btn btn--brass"
            onClick={() => choose(draft)}
          >
            Сохранить выбор
          </button>
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => choose({ analytics: false, ads: false })}
          >
            Только необходимые
          </button>
        </div>
      </dialog>
    </>
  );
}
