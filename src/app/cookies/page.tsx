import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { LegalLayout } from "@/components/LegalLayout";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Использование файлов cookie",
  description:
    "Какие файлы cookie и локальное хранилище использует сайт Decobrass, зачем нужна Яндекс Метрика и как изменить свой выбор.",
  path: "/cookies",
  image: "/images/og/cookies.jpg",
  imageAlt: "Файлы cookie на сайте Decobrass",
  robots: { index: false, follow: true },
});

export default function CookiesPage() {
  return (
    <LegalLayout
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Файлы cookie", href: "/cookies" },
      ]}
      title="Использование файлов cookie"
      description="Как сайт использует cookie и локальное хранилище браузера — и как вы можете изменить свой выбор."
      edition="Информационный раздел"
      current="cookies"
    >
      <p>
        Сайт decobrass.ru использует минимально необходимые технологии, чтобы
        работать корректно. Аналитические и рекламные инструменты подключаются
        только после вашего согласия.
      </p>

      <h2>Какие технологии используются</h2>
      <ul className="legal-list">
        <li>
          <strong>Необходимые.</strong> Локальное хранилище браузера
          <code>decobrass-cookie-consent-v1</code> запоминает ваш выбор по
          cookie, чтобы не спрашивать его заново при каждом переходе. Эти данные
          не передаются третьим лицам.
        </li>
        <li>
          <strong>Аналитические.</strong> Яндекс Метрика позволяет понимать,
          какие страницы и материалы востребованы. Счётчик подключается только
          после разрешения аналитических cookie. Яндекс Метрика может получать
          технические данные: IP-адрес, cookie, сведения о браузере и устройстве,
          просмотренные страницы и действия на сайте. Обработка данных
          регулируется{" "}
          <Link href={siteConfig.policyPath}>
            Политикой обработки персональных данных
          </Link>
          .
        </li>
        <li>
          <strong>Рекламные.</strong> Сейчас не активированы. Раздел
          предусмотрен для будущих рекламных инструментов, включая оценку
          эффективности кампаний в Яндекс Директе.
        </li>
      </ul>

      <h2>Как изменить свой выбор</h2>
      <p>
        Вы можете в любой момент открыть настройки cookie и изменить ранее
        выбранные категории. При отказе от аналитических cookie счётчик Яндекс
        Метрики не загружается.
      </p>
      <p>
        <CookieSettingsButton
          className="btn btn--brass"
          label="Открыть настройки cookie"
        />
      </p>
      <p>
        Также вы можете удалить сохранённые cookie и данные сайта в настройках
        браузера. После этого выбор нужно будет сделать заново.
      </p>

      <h2>Данные из форм</h2>
      <p>
        Данные, которые вы отправляете через формы заявок, обрабатываются в
        соответствии с{" "}
        <Link href={siteConfig.policyPath}>
          Политикой обработки персональных данных
        </Link>{" "}
        и{" "}
        <Link href={siteConfig.consentPath}>
          Согласием на обработку персональных данных
        </Link>
        . Формы на сайте не используют сторонние сервисы сбора заявок.
      </p>
    </LegalLayout>
  );
}
