import type { MetadataRoute } from "next";
import { isPreview, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

const routes: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/latunnyj-profil", priority: 0.9, changeFrequency: "monthly" },
  { path: "/dekorativnye_reshyotki", priority: 0.9, changeFrequency: "monthly" },
  { path: "/pochtovye-yashiki", priority: 0.9, changeFrequency: "monthly" },
  { path: "/nashi-raboty", priority: 0.8, changeFrequency: "monthly" },
  { path: "/ornamenty", priority: 0.8, changeFrequency: "monthly" },
  { path: "/kontakty", priority: 0.7, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreview) return [];

  const lastModified = new Date("2026-12-30T00:00:00.000Z");

  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
