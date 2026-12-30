import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { servicesBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = servicesBySlug["dekorativnye_reshyotki"];

export const metadata: Metadata = createMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.ogImage,
  imageAlt: service.title,
});

export default function DekorativnyeReshyotkiPage() {
  return <ServicePage service={service} />;
}
