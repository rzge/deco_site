import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { LeadSection } from "@/components/LeadSection";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Контакты — офис и производство в Москве",
  description:
    "Контакты Decobrass: производство в Москве, Черницынский проезд, 3с3. Телефон +7 925 118-98-99, email decobrass@yandex.ru. Работаем по всей России.",
  path: "/kontakty",
  image: "/images/og/contacts.jpg",
  imageAlt: "Контакты Decobrass — офис и производство в Москве",
});

export default function ContactsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Главная", href: "/" },
          { label: "Контакты", href: "/kontakty" },
        ]}
        eyebrow="Свяжитесь с нами"
        title="Контакты"
        description="Офис и производство в Москве. Ответим на вопросы, рассчитаем стоимость и подготовим предложение по вашему проекту."
      >
        <a
          href={siteConfig.phoneHref}
          className="btn btn--brass"
          data-goal="phone_click"
        >
          <Icon name="phone" size={18} />
          {siteConfig.phone}
        </a>
        <a
          href={siteConfig.emailHref}
          className="btn btn--outline-light"
          data-goal="email_click"
        >
          <Icon name="mail" size={18} />
          Написать на email
        </a>
      </PageHero>

      <section
        className="section section--paper contact-section"
        aria-labelledby="contacts-office-title"
      >
        <div className="shell contact-layout">
          <div className="contact-card">
            <p className="eyebrow">Офис и производство</p>
            <h2 id="contacts-office-title">Офис и производство в Москве</h2>
            <p className="contact-card__lead">
              Приезжайте или свяжитесь удобным способом.
            </p>

            <div className="contact-card__items">
              <div className="contact-detail">
                <span className="contact-detail__icon">
                  <Icon name="mapPin" size={22} />
                </span>
                <div>
                  <p className="contact-detail__label">Адрес</p>
                  <p className="contact-detail__value">
                    {siteConfig.productionAddress}
                  </p>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon">
                  <Icon name="phone" size={22} />
                </span>
                <div>
                  <p className="contact-detail__label">Телефон</p>
                  <a
                    className="contact-detail__value contact-detail__link"
                    href={siteConfig.phoneHref}
                    data-goal="phone_click"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon">
                  <Icon name="mail" size={22} />
                </span>
                <div>
                  <p className="contact-detail__label">Email</p>
                  <a
                    className="contact-detail__value contact-detail__link"
                    href={siteConfig.emailHref}
                    data-goal="email_click"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon">
                  <Icon name="clock" size={22} />
                </span>
                <div>
                  <p className="contact-detail__label">Режим работы</p>
                  <p className="contact-detail__value">
                    {siteConfig.hours}
                    <br />
                    {siteConfig.hoursWeekend}
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-card__actions">
              <a
                href={siteConfig.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--small"
              >
                Построить маршрут
                <Icon name="arrowUpRight" size={17} />
              </a>
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--small"
                data-goal="telegram_click"
              >
                Telegram
              </a>
              <a
                href={siteConfig.vk}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--small"
                data-goal="vk_click"
              >
                VK
              </a>
            </div>
          </div>

          <MapEmbed />
        </div>
      </section>

      <section
        className="section legal-requisites"
        aria-labelledby="legal-requisites-title"
      >
        <div className="shell legal-requisites__grid">
          <div>
            <p className="eyebrow">Реквизиты</p>
            <h2 id="legal-requisites-title">Оператор персональных данных</h2>
          </div>
          <div className="legal-requisites__content">
            <p>
              <strong>{siteConfig.legalName}</strong>
            </p>
            <p>ИНН {siteConfig.inn} · ОГРНИП {siteConfig.ogrnip}</p>
            <p>
              Адрес оператора, указанный в Политике: {siteConfig.legalAddress}
            </p>
            <p>
              Запросы по персональным данным:{" "}
              <a
                href={siteConfig.privacyEmailHref}
                data-goal="email_click"
              >
                {siteConfig.privacyEmail}
              </a>
            </p>
            <p className="legal-requisites__links">
              <Link href={siteConfig.policyPath}>
                Политика обработки персональных данных
              </Link>
              <Link href={siteConfig.consentPath}>
                Согласие на обработку персональных данных
              </Link>
            </p>
          </div>
        </div>
      </section>

      <LeadSection
        source="contacts_lead"
        title="Напишите нам"
        description="Опишите задачу, укажите материал, размеры и желаемые сроки. Мы свяжемся с вами в рабочее время и обсудим детали."
      />
    </>
  );
}
