import Link from "next/link";
import type { ReactNode } from "react";
import { CookieSettingsButton } from "./CookieSettingsButton";
import { PageHero } from "./PageHero";
import { siteConfig, withBasePath } from "@/lib/site";

export function LegalLayout({
  breadcrumbs,
  title,
  description,
  pdfHref,
  pdfLabel,
  edition,
  children,
  current,
}: {
  breadcrumbs: { label: string; href?: string }[];
  title: string;
  description: string;
  pdfHref?: string;
  pdfLabel?: string;
  edition?: string;
  children: ReactNode;
  current: "politika" | "soglasie" | "cookies";
}) {
  return (
    <>
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Документы"
        title={title}
        description={description}
      >
        {pdfHref && (
          <a
            href={withBasePath(pdfHref)}
            download
            className="btn btn--brass"
          >
            {pdfLabel ?? "Скачать PDF"}
          </a>
        )}
        {current === "cookies" && (
          <CookieSettingsButton
            className="btn btn--brass"
            label="Настройки cookie"
          />
        )}
      </PageHero>

      <section className="section legal-section">
        <div className="shell legal-layout">
          <aside className="legal-aside">
            <p className="eyebrow">Редакция</p>
            {edition && <p className="legal-aside__edition">{edition}</p>}
            <nav className="legal-aside__nav" aria-label="Правовые документы">
              <Link
                href={siteConfig.policyPath}
                aria-current={current === "politika" ? "page" : undefined}
              >
                Политика обработки персональных данных
              </Link>
              <Link
                href={siteConfig.consentPath}
                aria-current={current === "soglasie" ? "page" : undefined}
              >
                Согласие на обработку персональных данных
              </Link>
              <Link
                href={siteConfig.cookiePath}
                aria-current={current === "cookies" ? "page" : undefined}
              >
                Использование файлов cookie
              </Link>
            </nav>
            <p className="legal-aside__operator">
              {siteConfig.legalName}
              <br />
              ИНН {siteConfig.inn}
              <br />
              ОГРНИП {siteConfig.ogrnip}
            </p>
            {pdfHref && (
              <a href={withBasePath(pdfHref)} download className="text-link">
                {pdfLabel ?? "Скачать PDF"}
              </a>
            )}
          </aside>

          <article className="legal-document">{children}</article>
        </div>
      </section>
    </>
  );
}
