import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LeadSection } from "@/components/LeadSection";
import { OrnamentGallery } from "@/components/OrnamentGallery";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import ornamentsJson from "@/data/ornaments.json";
import type { Ornament } from "@/data/types";
import { absoluteUrl } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

const ornaments = ornamentsJson as Ornament[];

export const metadata: Metadata = createMetadata({
  title: "Орнаменты декоративных решёток — каталог из 127 узоров",
  description:
    "Каталог орнаментов декоративных решёток: 127 авторских узоров с артикулами. Выберите рисунок и закажите изготовление решётки по индивидуальным размерам.",
  path: "/ornamenty",
  image: "/images/og/ornaments.jpg",
  imageAlt: "Каталог орнаментов декоративных решёток Decobrass",
});

const catalogSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Орнаменты декоративных решёток",
  description:
    "Каталог из 127 авторских орнаментов для декоративных и вентиляционных решёток из латуни и стали.",
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: ornaments.length,
    itemListElement: ornaments.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "ImageObject",
        name: `Орнамент «${item.name}», артикул ${item.article}`,
        contentUrl: absoluteUrl(item.src),
      },
    })),
  },
};

export default function OrnamentsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Главная", href: "/" },
          { label: "Декоративные решётки", href: "/dekorativnye_reshyotki" },
          { label: "Орнаменты", href: "/ornamenty" },
        ]}
        eyebrow="127 авторских узоров"
        title="Орнаменты декоративных решёток"
        description="Выберите рисунок из каталога или закажите разработку по своему эскизу. Изготовим решётку из латуни или стали по индивидуальным размерам."
        image={{
          src: "/images/brand/ornament-medusa.webp",
          alt: "Авторский орнамент «Медуза» из латуни",
          width: 1200,
          height: 1200,
        }}
        aspect="square"
      >
        <Link href="#catalog" className="btn btn--brass">
          Смотреть каталог
          <Icon name="arrowRight" size={18} />
        </Link>
        <Link
          href="/dekorativnye_reshyotki#lead"
          className="btn btn--outline-light"
        >
          Заказать решётку
        </Link>
      </PageHero>

      <section
        className="section section--paper"
        id="catalog"
        aria-labelledby="ornaments-catalog-title"
      >
        <div className="shell">
          <SectionHeading
            eyebrow="01 / Каталог"
            title="Каталог орнаментов"
            text="Все узоры можно адаптировать под размеры и назначение изделия — от вентиляционной решётки в интерьере до фасадного элемента. Не нашли подходящий рисунок? Разработаем новый по вашему эскизу."
            id="ornaments-catalog-title"
          />
          <OrnamentGallery items={ornaments} />
        </div>
      </section>

      <LeadSection
        source="ornaments_lead"
        title="Не нашли нужный орнамент?"
        description="Пришлите эскиз, ссылку или описание идеи — предложим решение и подготовим расчёт по вашим размерам. Можно изготовить решётку с нуля или адаптировать существующий узор."
      />
      <JsonLd data={catalogSchema} />
    </>
  );
}
