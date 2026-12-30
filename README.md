# Сайт Decobrass

Новая версия сайта Decobrass, подготовленная для размещения **на отдельном домене**. Старый сайт на [decobrass.ru](https://decobrass.ru) остаётся активным.

> **Перед публикацией обязательно пройдите [PRE-LAUNCH.md](PRE-LAUNCH.md).**  
> Новый сайт должен использовать отдельный домен, отдельный счётчик Яндекс Метрики и новый код подтверждения Яндекс Вебмастера. Старый счётчик `109686573` и старый домен использовать нельзя.

Сайт переписан с Tilda на **Next.js 16 (App Router, TypeScript)**: контент и изображения перенесены, добавлены техническое SEO, адаптивная вёрстка, формы с согласием на обработку персональных данных, локальные документы и подготовка к Яндекс Метрике, Яндекс Директу и CRM.

![Главная страница Decobrass](docs/screenshots/home-desktop.jpg)
![Мобильная версия](docs/screenshots/home-mobile.jpg)

## Быстрый старт

Требования: Node.js 20.9+ (рекомендуется 22 LTS).

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Откройте http://localhost:3000. В `.env.local` обязательно замените `NEXT_PUBLIC_SITE_URL` на новый домен, а `NEXT_PUBLIC_YM_ID` — на новый счётчик. Подробности — в [PRE-LAUNCH.md](PRE-LAUNCH.md).

Для проверки формы без почты и CRM включите в `.env.local`:

```env
LEAD_DEV_STORE=1
```

Заявки в этом режиме складываются в `.data/leads.ndjson` (файл исключён из Git).

Production-сборка:

```powershell
npm run build
npm run start
```

Проверка типов:

```powershell
npm run typecheck
```

### Docker

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://<новый-домен> \
  --build-arg NEXT_PUBLIC_YM_ID=<новый-счётчик> \
  --build-arg NEXT_PUBLIC_YANDEX_VERIFICATION=<новый-код> \
  -t decobrass .

docker run --env-file .env.local -p 3000:3000 decobrass
```

Публичные переменные (`NEXT_PUBLIC_*`) вшиваются в клиентскую сборку, поэтому для Docker их нужно передавать как build args, а не только в `--env-file`. Секреты SMTP/CRM передаются в `--env-file`.

## Preview на GitHub Pages

Preview-версия для просмотра дизайна собирается отдельно: статический экспорт с `basePath` под проект GitHub Pages, без API, форм, Метрики и индексации. Production-сборка при этом не меняется.

- Репозиторий: `https://github.com/rzge/deco_site`
- Адрес preview: `https://rzge.github.io/deco_site/`
- Публикация: ветка `gh-pages` (Settings → Pages → Deploy from a branch → `gh-pages` / `/`)
- Локальная сборка: `npm run build:preview`
- Результат сборки: `.next-preview/`
- Шаблон автоматической сборки: `docs/github-pages-workflow.yml`

Репозиторий публичный, GitHub Pages уже включён и публикует содержимое ветки `gh-pages`. Для обновления preview пересоберите его командой `npm run build:preview` и отправьте содержимое `.next-preview` в ветку `gh-pages`.

Шаблон workflow для автоматической сборки через GitHub Actions лежит в `docs/github-pages-workflow.yml`. Чтобы его включить, скопируйте файл в `.github/workflows/deploy-preview.yml`; для этой операции у GitHub-токена должно быть право `workflow`.

В preview-режиме формы отключены (поля видны, но не отправляются), Метрика не загружается, страницы закрыты от индексации. Это именно дизайн-превью, а не production-сайт. Подробная инструкция — в [`docs/github-pages-preview.md`](docs/github-pages-preview.md).

## Что где лежит

| Что | Где |
| --- | --- |
| Телефон, email, реквизиты, адреса, ссылки на документы | `src/lib/site.ts` |
| Услуги и преимущества | `src/data/services.ts` |
| Контент главной, FAQ, кейсы | `src/data/home.ts` |
| Товары и изображения услуг | `src/data/*-products.json`, `public/images/` |
| Портфолио | `src/data/portfolio.json`, `public/images/portfolio/` |
| Каталог орнаментов | `src/data/ornaments.json`, `public/images/ornaments/` |
| PDF-документы | `public/docs/` |
| Стили | `src/app/globals.css` |
| Форма и API | `src/components/LeadForm.tsx`, `src/app/api/lead/route.ts` |
| Cookie-согласие | `src/components/CookieBanner.tsx`, `src/lib/consent.ts` |
| Яндекс Метрика | `src/components/YandexMetrika.tsx`, `src/lib/analytics.ts` |
| SEO-документация | `docs/audit.md` |
| Требования 152-ФЗ | `docs/152-fz.md` |
| Метрика, Директ, CRM | `docs/analytics-direct-crm.md` |

## Страницы

| URL | Назначение |
| --- | --- |
| `/` | Главная |
| `/latunnyj-profil` | Латунный профиль |
| `/dekorativnye_reshyotki` | Декоративные решётки |
| `/pochtovye-yashiki` | Почтовые ящики |
| `/nashi-raboty` | Портфолио и кейсы |
| `/ornamenty` | Каталог из 127 орнаментов |
| `/kontakty` | Контакты, схема проезда, реквизиты |
| `/politika` | Политика обработки персональных данных |
| `/soglasie` | Согласие на обработку персональных данных |
| `/cookies` | Информация о cookie |

Старые адреса Tilda перенаправляются с кодом 301: `/dekorativnye-reshyotki` → `/dekorativnye_reshyotki`, `/page144483076.html` → `/ornamenty`, `/privacy` → `/politika`, `/consent` → `/soglasie`.

## Формы и CRM

Форма отправляет данные на `POST /api/lead`. Сервер проверяет поля, обязательность согласия, honeypot, время заполнения и частоту запросов.

Каналы доставки:

- **Email** — через SMTP. Задайте `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `LEAD_NOTIFY_EMAIL`.
- **CRM** — через универсальный webhook. Задайте `CRM_WEBHOOK_URL` и при необходимости `CRM_WEBHOOK_TOKEN`. Webhook получает JSON:

```json
{
  "event": "lead.created",
  "site": "<новый-домен>",
  "lead": {
    "id": "uuid",
    "createdAt": "ISO-8601",
    "source": "home_lead",
    "pageUrl": "/",
    "referrer": "https://yandex.ru/...",
    "name": "Имя",
    "phone": "+7 ...",
    "email": "client@example.ru",
    "comment": "Описание задачи",
    "consent": { "given": true, "version": "2026-12", "givenAt": "ISO-8601" },
    "utm": { "utm_source": "yandex", "utm_medium": "cpc" }
  }
}
```

Webhook можно принять в n8n, Make, внутреннем сервисе или в Bitrix24 через сценарий. Если не настроен ни один канал, в production форма возвращает понятную ошибку и не теряет заявку молча. Без `LEAD_DEV_STORE=1` данные в файл не пишутся.

## Яндекс Метрика и Директ

Счётчик подключается только после согласия на аналитические cookie и задаётся через `NEXT_PUBLIC_YM_ID`. **Счётчик старого сайта `109686573` использовать нельзя** — новый сайт должен получить отдельный счётчик для нового домена. Код намеренно завершает сборку с ошибкой, если в `NEXT_PUBLIC_YM_ID` передан `109686573`.

Цели, которые отправляет сайт:

- `form_start` — начало заполнения формы;
- `lead_submit` — успешная отправка заявки;
- `phone_click`, `email_click`, `telegram_click`, `vk_click`;
- `presentation_download`.

После подключения счётчика к Яндекс Директу создайте соответствующие цели в Метрике и используйте их в кампаниях. UTM-метки и `yclid` передаются в заявку без хранения в браузере.

Подробности — в `docs/analytics-direct-crm.md`.

## SEO

- статические страницы с серверным рендерингом, `sitemap.xml`, `robots.txt`;
- 301-редиректы со старых URL;
- canonical, Open Graph, Twitter Card, favicon и apple-icon;
- микроразметка JSON-LD: `LocalBusiness`, `Service`, `BreadcrumbList`, `FAQPage`, `ImageGallery`, `CollectionPage`;
- локальные шрифты и изображения, оптимизация через `next/image` (AVIF/WebP);
- код подтверждения Яндекс Вебмастера задаётся через `NEXT_PUBLIC_YANDEX_VERIFICATION` для нового домена;
- в `robots.txt` добавлен `Clean-param` для UTM-меток.

## Документы и 152-ФЗ

Оригинальные PDF загружены в `public/docs/`:

- `politika-obrabotki-pd.pdf`
- `soglasie-na-obrabotku-pd.pdf`
- `prezentaciya-dlya-zastroyshchikov.pdf` (презентация с исходного сайта)

У каждой формы есть обязательный чекбокс согласия без предустановленного значения; ссылки ведут на HTML-версии документов. Cookie-баннер не загружает Метрику до согласия, документы и шрифты размещены на сайте, а не в Google Drive и Google Fonts.

**Перед публикацией обязательно прочитайте [`PRE-LAUNCH.md`](PRE-LAUNCH.md) и `docs/152-fz.md`:** оператор подтверждён владельцем — ИП Труханов Б. В., эти реквизиты используются во всех новых документах и разметке. Остаётся привести Политику в соответствие с cookie/Метрикой и комментариями из форм, обновить PDF Согласия, а также указать в документах новый домен (сейчас тексты привязаны к `www.decobrass.ru`).

## Проверки

- `npm run typecheck` — TypeScript;
- ручные smoke-проверки страниц, редиректов, sitemap, robots, JSON-LD;
- браузерные проверки (Chrome/Playwright): cookie-согласие, формы, галереи, мобильное меню, карта, отсутствие горизонтального скролла;
- проверена передача UTM и `yclid` в заявку и отправка целей `form_start` и `lead_submit` в очередь Метрики;
- Lighthouse (mobile): Performance 94, Accessibility 100, Best Practices 100, SEO 100.

## Документация

- [`PRE-LAUNCH.md`](PRE-LAUNCH.md) — чек-лист обязательных действий перед публикацией на новом домене;
- [`docs/github-pages-preview.md`](docs/github-pages-preview.md) — как устроен и как публикуется preview на GitHub Pages;
- [`docs/audit.md`](docs/audit.md) — аудит исходного сайта и что изменено;
- [`docs/152-fz.md`](docs/152-fz.md) — соответствие 152-ФЗ и открытые юридические вопросы;
- [`docs/analytics-direct-crm.md`](docs/analytics-direct-crm.md) — Метрика, Директ, CRM.
