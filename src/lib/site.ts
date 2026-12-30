// Старый сайт остаётся на decobrass.ru. Новый сайт должен получить собственный
// домен и собственный счётчик Метрики. Значения по умолчанию намеренно не
// привязаны к старому сайту.
const configuredYmId = process.env.NEXT_PUBLIC_YM_ID?.trim() ?? "";

if (configuredYmId === "109686573") {
  throw new Error(
    "NEXT_PUBLIC_YM_ID=109686573 принадлежит старому сайту decobrass.ru. Создайте отдельный счётчик для нового домена.",
  );
}

export const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

const normalizeBasePath = (value: string | undefined) => {
  const trimmed = (value ?? "").trim();
  if (!trimmed || trimmed === "/") return "";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}`;
};

const configuredBasePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
const configuredSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

const siteUrlWithBasePath =
  configuredBasePath &&
  (() => {
    try {
      return new URL(configuredSiteUrl).pathname.replace(/\/+$/, "") !== configuredBasePath;
    } catch {
      return true;
    }
  })()
    ? `${configuredSiteUrl}${configuredBasePath}`
    : configuredSiteUrl;

export const siteConfig = {
  name: "Decobrass",
  shortName: "Decobrass",
  legalName: "ИП Труханов Борис Вальтерович",
  legalNameShort: "ИП Труханов Б. В.",
  inn: "770104189330",
  ogrnip: "325774600663560",
  url: siteUrlWithBasePath,
  basePath: configuredBasePath,
  phone: "+7 925 118-98-99",
  phoneHref: "tel:+79251189899",
  email: "decobrass@yandex.ru",
  emailHref: "mailto:decobrass@yandex.ru",
  privacyEmail: "2671001@mail.ru",
  privacyEmailHref: "mailto:2671001@mail.ru",
  telegram: "https://t.me/deco_brass",
  vk: "https://vk.com/id784186357",
  productionAddress: "г. Москва, Черницынский проезд, 3с3",
  productionAddressShort: "Черницынский проезд, 3с3",
  productionPostalCode: "107199",
  legalAddress:
    "105082, г. Москва, ул. Большая Почтовая, д. 18/20, корп. 4, кв. 102",
  hours: "Пн–Пт: 10:00–18:00",
  hoursWeekend: "Сб–Вс: выходной",
  foundedYear: 2015,
  coordinates: {
    latitude: 55.817851,
    longitude: 37.791855,
  },
  yandexMapsUrl:
    "https://yandex.ru/maps/?ll=37.791855%2C55.817851&z=17&text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%A7%D0%B5%D1%80%D0%BD%D0%B8%D1%86%D1%8B%D0%BD%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BF%D1%80%D0%BE%D0%B5%D0%B7%D0%B4%2C%203%D1%813",
  yandexMapEmbedUrl:
    "https://yandex.ru/map-widget/v1/?ll=37.791855%2C55.817851&z=17&text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%A7%D0%B5%D1%80%D0%BD%D0%B8%D1%86%D1%8B%D0%BD%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BF%D1%80%D0%BE%D0%B5%D0%B7%D0%B4%2C%203%D1%813",
  presentationPath: "/docs/prezentaciya-dlya-zastroyshchikov.pdf",
  policyPath: "/politika",
  consentPath: "/soglasie",
  cookiePath: "/cookies",
  policyPdfPath: "/docs/politika-obrabotki-pd.pdf",
  consentPdfPath: "/docs/soglasie-na-obrabotku-pd.pdf",
  policyEdition: "15 июля 2026 г.",
  yandexVerification: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ?? "",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ?? "",
  yandexMetrikaId: configuredYmId,
};

export const navigation = [
  { href: "/", label: "Главная" },
  { href: "/latunnyj-profil", label: "Латунный профиль" },
  { href: "/dekorativnye_reshyotki", label: "Декоративные решётки" },
  { href: "/pochtovye-yashiki", label: "Почтовые ящики" },
  { href: "/nashi-raboty", label: "Наши работы" },
  { href: "/kontakty", label: "Контакты" },
] as const;

export const serviceNavigation = [
  { href: "/latunnyj-profil", label: "Латунный профиль" },
  { href: "/dekorativnye_reshyotki", label: "Декоративные решётки" },
  { href: "/pochtovye-yashiki", label: "Почтовые ящики" },
  { href: "/ornamenty", label: "Орнаменты решёток" },
] as const;

export const legalNavigation = [
  { href: "/politika", label: "Политика обработки персональных данных" },
  { href: "/soglasie", label: "Согласие на обработку персональных данных" },
  { href: "/cookies", label: "Файлы cookie" },
] as const;

export const absoluteUrl = (path = "/") =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;

export const withBasePath = (path: string) => {
  if (!path.startsWith("/") || !siteConfig.basePath) return path;
  return `${siteConfig.basePath}${path}`;
};

export const yandexMetrikaId = (() => {
  const parsed = Number.parseInt(siteConfig.yandexMetrikaId, 10);
  return Number.isFinite(parsed) ? parsed : null;
})();
