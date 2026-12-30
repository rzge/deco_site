import { NextResponse } from "next/server";
import { isPreview, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  if (isPreview) {
    return new NextResponse("User-agent: *\nDisallow: /\n", {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  const site = new URL(siteConfig.url);
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    "Clean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term /",
    `Host: ${site.host}`,
    `Sitemap: ${siteConfig.url}/sitemap.xml`,
    "",
  ].join("\n");

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
