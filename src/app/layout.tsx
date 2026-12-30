import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TopBar } from "@/components/TopBar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CookieBanner } from "@/components/CookieBanner";
import { YandexMetrika } from "@/components/YandexMetrika";
import { AttributionCapture } from "@/components/AttributionCapture";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, isPreview, siteConfig, withBasePath } from "@/lib/site";

const defaultTitle =
  "Производство декоративных изделий из латуни и стали — Decobrass";
const defaultDescription =
  "Производство декоративных изделий из латуни и стали на заказ в Москве: латунный профиль, вентиляционные решётки и почтовые ящики. Работа по чертежам, монтаж, доставка по России.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: "%s | Decobrass",
  },
  description: defaultDescription,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "business",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: defaultDescription,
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
    title: defaultTitle,
    description: defaultDescription,
    images: [absoluteUrl("/images/og/home.jpg")],
  },
  robots: isPreview
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
  verification: {
    yandex: siteConfig.yandexVerification || undefined,
    google: siteConfig.googleVerification || undefined,
  },
  other: {
    "geo.region": "RU-MOW",
    "geo.placename": "Москва",
    ICBM: `${siteConfig.coordinates.latitude}, ${siteConfig.coordinates.longitude}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171713",
  colorScheme: "light",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  alternateName: "Декоративная латунь Decobrass",
  description:
    "Производство декоративных изделий из латуни, меди, бронзы и нержавеющей стали: латунный профиль, вентиляционные решётки, почтовые ящики, ресепшены и фасадные элементы.",
  url: siteConfig.url,
  logo: absoluteUrl("/images/brand/logo-ag.png"),
  image: absoluteUrl("/images/og/home.jpg"),
  telephone: siteConfig.phone.replace(/[^\d+]/g, ""),
  email: siteConfig.email,
  taxID: siteConfig.inn,
  identifier: siteConfig.ogrnip,
  founder: {
    "@type": "Person",
    name: "Труханов Борис Вальтерович",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.productionAddressShort,
    addressLocality: "Москва",
    postalCode: siteConfig.productionPostalCode,
    addressCountry: "RU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.coordinates.latitude,
    longitude: siteConfig.coordinates.longitude,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "10:00",
      closes: "18:00",
    },
  ],
  areaServed: {
    "@type": "Country",
    name: "Россия",
  },
  sameAs: [siteConfig.telegram, siteConfig.vk],
  priceRange: "по запросу",
  knowsAbout: [
    "Латунный профиль",
    "Декоративные решётки",
    "Вентиляционные решётки",
    "Почтовые ящики",
    "Ресепшены",
    "Декоративная металлообработка",
  ],
  slogan: "Точность. Качество. Надёжность.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        <link
          rel="preload"
          href={withBasePath("/fonts/cormorant-cyrillic.woff2")}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={withBasePath("/fonts/cormorant-latin.woff2")}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={withBasePath("/fonts/manrope-cyrillic.woff2")}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={withBasePath("/fonts/manrope-latin.woff2")}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip-link" href="#content">
          Перейти к содержанию
        </a>
        <TopBar />
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
        <CookieBanner />
        <YandexMetrika />
        <AttributionCapture />
        <JsonLd data={organizationSchema} />
      </body>
    </html>
  );
}
