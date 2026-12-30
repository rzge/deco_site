import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CaseGrid } from "@/components/CaseGrid";
import { FeatureGrid } from "@/components/FeatureGrid";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LeadSection } from "@/components/LeadSection";
import { SectionHeading } from "@/components/SectionHeading";
import {
  homeAbout,
  homeAdvantages,
  homeFaqs,
  homeStats,
} from "@/data/home";
import homeGalleryJson from "@/data/home-gallery.json";
import { homeServiceCards } from "@/data/services";
import type { GalleryImage } from "@/data/types";
import { absoluteUrl } from "@/lib/site";

const homeGallery = homeGalleryJson as GalleryImage[];

export const metadata: Metadata = {
  title: {
    absolute: "Decobrass — производство изделий из латуни и стали",
  },
  description:
    "Производство декоративных изделий из латуни и стали в Москве: профиль, решётки, почтовые ящики. Собственное производство, работа по чертежам, монтаж.",
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    url: absoluteUrl("/"),
    title: "Decobrass — декоративная латунь и сталь",
    description:
      "Проектирование, производство и монтаж декоративных изделий из латуни и стали. Более 300 проектов с 2015 года.",
    images: [
      {
        url: absoluteUrl("/images/og/home.jpg"),
        width: 1200,
        height: 630,
        alt: "Decobrass — производство декоративных изделий из латуни и стали",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Decobrass — декоративная латунь и сталь",
    description:
      "Производство изделий из латуни и стали на заказ в Москве. Профиль, решётки, почтовые ящики.",
    images: [absoluteUrl("/images/og/home.jpg")],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="shell hero__grid">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--light">
              Собственное производство · Москва · с 2015 года
            </p>
            <h1 id="home-title">
              Производство декоративных изделий из{" "}
              <span className="hero__accent">латуни и стали</span>
            </h1>
            <p className="hero__subtitle">
              Проектирование, производство, монтаж
            </p>
            <p className="hero__lead">
              Работаем по чертежам, эскизам и 3D-моделям — от единичного
              изделия до серийной партии. Латунь, медь, бронза и нержавеющая
              сталь AISI 304.
            </p>

            <div className="hero__actions">
              <Link href="#lead" className="btn btn--brass btn--large">
                Рассчитать проект
                <Icon name="arrowRight" size={18} />
              </Link>
              <Link
                href="/nashi-raboty"
                className="btn btn--outline-light btn--large"
              >
                Смотреть работы
              </Link>
            </div>

            <dl className="hero__stats">
              {homeStats.map((stat) => (
                <div className="hero__stat" key={stat.value}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero__media">
            <div className="hero__image-wrap">
              <Image
                src="/images/grilles/grille-01.webp"
                alt="Декоративные решётки из латуни и нержавеющей стали с разными видами обработки поверхности"
                fill
                preload
                quality={82}
                sizes="(max-width: 960px) 100vw, 46vw"
                className="hero__image"
              />
            </div>
            <div className="hero__badge">
              <span className="hero__badge-number">01</span>
              <span>
                Полный цикл
                <br />
                на собственном производстве
              </span>
            </div>
            <div className="hero__caption">
              Латунь · нержавеющая сталь · индивидуальная обработка
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section--paper"
        aria-labelledby="services-title"
      >
        <div className="shell">
          <SectionHeading
            eyebrow="01 / Направления"
            title="Три направления производства"
            text="От латунного профиля и декоративных решёток до почтовых ящиков для жилых комплексов. В каждом направлении — собственное производство, работа по вашим размерам и контроль качества."
            id="services-title"
          />

          <div className="services-grid">
            {homeServiceCards.map((card) => (
              <Link
                href={card.href}
                className="service-card"
                key={card.href}
              >
                <span className="service-card__media">
                  <Image
                    src={card.image.src}
                    alt={card.image.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className="service-card__image"
                  />
                  <span className="service-card__number">{card.number}</span>
                </span>
                <span className="service-card__body">
                  <span className="service-card__meta">{card.meta}</span>
                  <h3>{card.title}</h3>
                  <span className="service-card__text">{card.text}</span>
                  <span className="service-card__link">
                    Подробнее
                    <Icon name="arrowUpRight" size={17} />
                  </span>
                </span>
              </Link>
            ))}
          </div>

          <div className="section__foot-link">
            <Link href="/ornamenty">
              Смотреть каталог орнаментов
              <Icon name="arrowRight" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="section about"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="shell about__grid">
          <div className="about__copy">
            <p className="eyebrow">02 / О производстве</p>
            <h2 id="about-title">{homeAbout.title}</h2>
            {homeAbout.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="check-list">
              {homeAbout.facts.map((fact) => (
                <li key={fact}>
                  <Icon name="check" size={18} />
                  {fact}
                </li>
              ))}
            </ul>
            <Link href={homeAbout.cta.href} className="text-link">
              {homeAbout.cta.label}
              <Icon name="arrowRight" size={17} />
            </Link>
          </div>

          <div className="about__media">
            <div className="about__image-main">
              <Image
                src={homeGallery[5].src}
                alt={homeGallery[5].alt}
                fill
                sizes="(max-width: 900px) 100vw, 42vw"
                className="about__image"
              />
              <span className="about__since">с 2015 года</span>
            </div>
            <div className="about__image-small" aria-hidden="true">
              <Image
                src={homeGallery[0].src}
                alt=""
                fill
                sizes="200px"
                className="about__image"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section--cream"
        aria-labelledby="advantages-title"
      >
        <div className="shell">
          <SectionHeading
            eyebrow="03 / Преимущества"
            title="Почему клиенты выбирают нас?"
            text="Мы контролируем производство от первой заявки до отгрузки. Это позволяет держать качество, сроки и стоимость под контролем."
            id="advantages-title"
          />
          <FeatureGrid
            items={homeAdvantages}
            icons={[
              "factory",
              "layers",
              "ruler",
              "user",
              "calendar",
              "shield",
            ]}
          />
        </div>
      </section>

      <section
        className="section section--paper gallery-section"
        aria-labelledby="home-gallery-title"
      >
        <div className="shell">
          <div className="gallery-section__head">
            <SectionHeading
              eyebrow="04 / Избранные работы"
              title="Изделия, которые завершают проект"
              text="Фасады, интерьеры, входные группы и холлы. Смотрите, как латунь и сталь работают в реальных объектах."
              id="home-gallery-title"
            />
            <Link href="/nashi-raboty" className="btn btn--outline btn--small">
              Все работы
              <Icon name="arrowRight" size={17} />
            </Link>
          </div>
          <GalleryGrid items={homeGallery} columns={3} />
        </div>
      </section>

      <section className="section cases-section" aria-labelledby="cases-title">
        <div className="shell">
          <SectionHeading
            eyebrow="05 / Крупные проекты"
            title="Проекты, которые говорят за нас"
            text="Более 300 реализованных проектов с 2015 года. Среди заказчиков — девелоперы и архитектурные бюро, которым важны точность и сроки."
            light
            id="cases-title"
          />

          <CaseGrid limit={3} />

          <div className="cases-section__foot">
            <p>По материалам презентации компании.</p>
            <Link href="/nashi-raboty" className="text-link text-link--light">
              Смотреть все проекты
              <Icon name="arrowRight" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section faq-section" aria-labelledby="faq-title">
        <div className="shell faq-container">
          <div className="faq-intro">
            <p className="eyebrow">06 / Вопросы</p>
            <h2 id="faq-title">Частые вопросы</h2>
            <p>
              Собрали то, что чаще всего спрашивают о материалах, сроках и
              работе с чертежами. Если не нашли ответ — позвоните или оставьте
              заявку.
            </p>
            <a
              href="tel:+79251189899"
              className="text-link"
              data-goal="phone_click"
            >
              +7 925 118-98-99
              <Icon name="arrowRight" size={17} />
            </a>
          </div>

          <div className="faq-list">
            {homeFaqs.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <LeadSection source="home_lead" showPresentation />
      <JsonLd data={faqSchema} />
    </>
  );
}
