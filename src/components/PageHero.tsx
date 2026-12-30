import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

type PageHeroProps = {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  aspect?: "landscape" | "portrait" | "square";
  children?: ReactNode;
};

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  image,
  aspect = "landscape",
  children,
}: PageHeroProps) {
  return (
    <section className={`page-hero${image ? "" : " page-hero--text"}`}>
      <div className="shell page-hero__grid">
        <div className="page-hero__copy">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow eyebrow--light">{eyebrow}</p>
          <h1>{title}</h1>
          {description && <div className="page-hero__lead">{description}</div>}
          {children && <div className="page-hero__actions">{children}</div>}
        </div>

        {image && (
          <div className={`page-hero__media page-hero__media--${aspect}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(max-width: 960px) 100vw, 44vw"
              className="page-hero__image"
            />
          </div>
        )}
      </div>
    </section>
  );
}
