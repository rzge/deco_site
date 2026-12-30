import Image from "next/image";
import Link from "next/link";
import { PageHero } from "./PageHero";
import { SectionHeading } from "./SectionHeading";
import { ProductGroups } from "./ProductGroups";
import { FeatureGrid } from "./FeatureGrid";
import { LeadSection } from "./LeadSection";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import ornamentsJson from "@/data/ornaments.json";
import type { ServiceContent } from "@/data/services";
import type { Ornament } from "@/data/types";
import { absoluteUrl, siteConfig } from "@/lib/site";

const ornaments = ornamentsJson as Ornament[];
const ornamentPreview = ["100-almaz", "149-kolchuga", "146-klassik", "153-krestotsvet"]
  .map((id) => ornaments.find((item) => item.id === id))
  .filter((item): item is Ornament => Boolean(item));

const benefitIcons = {
  "latunnyj-profil": ["factory", "ruler", "shield", "calendar", "layers"],
  dekorativnye_reshyotki: ["factory", "layers", "shield", "calendar", "ruler"],
  "pochtovye-yashiki": ["layers", "factory", "ruler", "send", "user"],
} as const;

export function ServicePage({ service }: { service: ServiceContent }) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`${service.href}#service`),
    name: service.title,
    serviceType: service.navLabel,
    description: service.seoDescription,
    url: absoluteUrl(service.href),
    image: absoluteUrl(service.ogImage),
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: { "@type": "Country", name: "Россия" },
  };

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Главная", href: "/" },
          { label: service.navLabel, href: service.href },
        ]}
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.lead}
        image={service.heroImage}
      >
        <Link href="#lead" className="btn btn--brass">
          Получить расчёт
          <Icon name="arrowRight" size={18} />
        </Link>
        <a
          href={siteConfig.phoneHref}
          className="btn btn--outline-light"
          data-goal="phone_click"
        >
          <Icon name="phone" size={18} />
          {siteConfig.phone}
        </a>
      </PageHero>

      <section className="section service-overview" aria-labelledby="overview-title">
        <div className="shell service-overview__grid">
          <div className="service-overview__heading">
            <p className="eyebrow">01 / О направлении</p>
            <h2 id="overview-title">{service.overviewTitle}</h2>
          </div>
          <div className="service-overview__text">
            {service.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper service-catalog" aria-labelledby="catalog-title">
        <div className="shell">
          <SectionHeading
            eyebrow="02 / Каталог"
            title="Каталог изделий"
            text="Примеры изделий и варианты исполнения. Размеры, материал, толщину и тип обработки согласуем под ваш проект."
            id="catalog-title"
          />
          <ProductGroups groups={service.groups} />
        </div>
      </section>

      {service.ornamentLink && ornamentPreview.length > 0 && (
        <section
          className="section ornament-teaser"
          aria-labelledby="ornament-teaser-title"
        >
          <div className="shell ornament-teaser__grid">
            <div className="ornament-teaser__copy">
              <p className="eyebrow eyebrow--light">Каталог орнаментов</p>
              <h2 id="ornament-teaser-title">
                Более 100 авторских орнаментов
              </h2>
              <p>
                Алмаз, Кольчуга, Классик, Крестоцвет — и ещё десятки узоров,
                которые можно адаптировать под размеры вашей решётки.
              </p>
              <Link
                href="/ornamenty"
                className="btn btn--brass"
              >
                Смотреть каталог
                <Icon name="arrowRight" size={18} />
              </Link>
            </div>
            <div className="ornament-teaser__gallery">
              {ornamentPreview.map((item) => (
                <Link
                  href="/ornamenty"
                  className="ornament-teaser__item"
                  key={item.id}
                  aria-label={`Открыть каталог орнаментов: ${item.name}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 700px) 50vw, 20vw"
                    className="ornament-teaser__image"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--cream service-capabilities" aria-labelledby="capabilities-title">
        <div className="shell">
          <SectionHeading
            eyebrow="03 / Возможности"
            title={service.capabilitiesTitle}
            text={service.capabilitiesText}
            id="capabilities-title"
          />
          <FeatureGrid items={service.capabilities} columns={2} />
        </div>
      </section>

      <section className="section service-benefits" aria-labelledby="benefits-title">
        <div className="shell">
          <SectionHeading
            eyebrow="04 / Преимущества"
            title={service.benefitsTitle}
            id="benefits-title"
          />
          <FeatureGrid
            items={service.benefits}
            icons={[...benefitIcons[service.slug]]}
          />
          {service.footnote && (
            <p className="service-footnote">{service.footnote}</p>
          )}
        </div>
      </section>

      <LeadSection
        source={`${service.slug}_lead`}
        showPresentation={service.slug === "pochtovye-yashiki"}
      />
      <JsonLd data={serviceSchema} />
    </>
  );
}
