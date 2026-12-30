import type { NextConfig } from "next";

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "[Decobrass] NEXT_PUBLIC_SITE_URL не задан. Canonical, sitemap, robots и Open Graph будут использовать http://localhost:3000. Перед production-сборкой укажите адрес нового домена.",
  );
}

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";
const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim();
const basePath =
  !rawBasePath || rawBasePath === "/"
    ? ""
    : `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  ...(isPreview
    ? {
        output: "export" as const,
        distDir: ".next-preview",
        basePath,
        trailingSlash: true,
        images: {
          loader: "custom" as const,
          loaderFile: "./src/lib/image-loader.ts",
        },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
          qualities: [75, 82, 90],
        },
      }),
  ...(isPreview
    ? {}
    : {
        async redirects() {
          return [
            {
              source: "/index.html",
              destination: "/",
              statusCode: 301,
            },
            {
              source: "/dekorativnye-reshyotki",
              destination: "/dekorativnye_reshyotki",
              statusCode: 301,
            },
            {
              source: "/page144483076.html",
              destination: "/ornamenty",
              statusCode: 301,
            },
            {
              source: "/page144483076",
              destination: "/ornamenty",
              statusCode: 301,
            },
            {
              source: "/privacy",
              destination: "/politika",
              statusCode: 301,
            },
            {
              source: "/consent",
              destination: "/soglasie",
              statusCode: 301,
            },
            {
              source: "/second_page",
              destination: "/dekorativnye_reshyotki",
              statusCode: 301,
            },
          ];
        },
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                { key: "Content-Language", value: "ru" },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=31536000; includeSubDomains",
                },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
