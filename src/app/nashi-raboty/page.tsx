import type { Metadata } from "next";
import Link from "next/link";
import { CaseGrid } from "@/components/CaseGrid";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LeadSection } from "@/components/LeadSection";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioIntro } from "@/data/home";
import portfolioJson from "@/data/portfolio.json";
import type { GalleryImage } from "@/data/types";
import { absoluteUrl } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

const portfolio = portfolioJson as GalleryImage[];

export const metadata: Metadata = createMetadata({
  title: "Наши работы — 300+ проектов декоративной металлообработки",
  description:
    "Наши работы: более 300 проектов декоративной металлообработки с 2015 года. Решётки, почтовые ящики, ресепшены и фасадные элементы из латуни и стали.",
  path: "/nashi-raboty",
  image: "/images/og/portfolio.jpg",
  imageAlt: "Наши работы Decobrass — декоративные изделия из латуни и стали",
});

const gallerySchema = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Наши работы — Decobrass",
  description:
    "Реализованные проекты декоративной металлообработки: решётки, почтовые ящики, ресепшены, фасадные элементы.",
  image: portfolio.map((item) => absoluteUrl(item.src)),
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Главная", href: "/" },
          { label: "Наши работы", href: "/nashi-raboty" },
        ]}
        eyebrow="Портфолио"
        title="Наши работы"
        description={portfolioIntro}
      >
        <Link href="#lead" className="btn btn--brass">
          Обсудить проект
          <Icon name="arrowRight" size={18} />
        </Link>
        <Link href="#cases" className="btn btn--outline-light">
          Смотреть кейсы
        </Link>
      </PageHero>

      <section
        className="section section--paper"
        aria-labelledby="portfolio-gallery-title"
      >
        <div className="shell">
          <SectionHeading
            eyebrow="01 / Галерея"
            title="Реализованные проекты"
            text="Решётки для интерьеров и фасадов, почтовые ящики, ресепшены, декоративные экраны и элементы входных групп. Нажмите на изображение, чтобы рассмотреть детали."
            id="portfolio-gallery-title"
          />
          <GalleryGrid items={portfolio} columns={3} />
        </div>
      </section>

      <section
        className="section section--cream"
        id="cases"
        aria-labelledby="portfolio-cases-title"
      >
        <div className="shell">
          <SectionHeading
            eyebrow="02 / Кейсы"
            title="Крупные проекты"
            text="Жилые комплексы и общественные пространства, где наши изделия стали частью архитектуры."
            id="portfolio-cases-title"
          />
          <CaseGrid />
          <p className="service-footnote">
            По материалам презентации компании. Количество, сроки и состав
            работ приведены по реализованным проектам.
          </p>
        </div>
      </section>

      <LeadSection source="portfolio_lead" />
      <JsonLd data={gallerySchema} />
    </>
  );
}
