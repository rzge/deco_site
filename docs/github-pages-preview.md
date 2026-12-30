# Preview на GitHub Pages

![Preview в статической сборке](screenshots/preview-pages.jpg)

## Назначение

Preview нужен, чтобы показать дизайн нового сайта и собрать замечания до production-запуска. Старый сайт `decobrass.ru` остаётся активным.

- Репозиторий: `https://github.com/rzge/deco_site`
- Адрес preview: `https://rzge.github.io/deco_site/`
- Исходники: ветка `main`
- Публикация: ветка `gh-pages` (Pages → Deploy from a branch)
- Локальная сборка: `npm run build:preview`
- Каталог результата: `.next-preview/`
- Шаблон автоматической сборки: `docs/github-pages-workflow.yml`

## Что отличается от production

- Статический экспорт Next.js (`output: "export"`), без Node.js-сервера.
- API `/api/lead` отсутствует: во время preview-сборки `src/app/api` временно исключается и возвращается после сборки.
- Формы видны, но отключены; на них показывается плашка «Предварительный просмотр дизайна».
- Яндекс Метрика не подключается, даже если в `.env.local` есть её ID.
- Все страницы получают `noindex, nofollow`.
- `robots.txt` запрещает обход.
- `sitemap.xml` пустой.
- В документы и PDF-файлы ведут пути с `basePath` (`/deco_site/docs/...`).
- Шрифты и изображения учитывают `basePath`.
- Редиректы из `next.config.ts` в статическом preview не работают — это ограничение GitHub Pages.

Дизайн, контент, навигация, галереи, каталог орнаментов и карта остаются как в production.

## Публикация

Сейчас GitHub Pages настроен так:

- **Source:** Deploy from a branch
- **Branch:** `gh-pages`
- **Folder:** `/ (root)`

Репозиторий `rzge/deco_site` публичный, страница доступна по адресу `https://rzge.github.io/deco_site/`.

### Обновление preview

1. Выполните `npm run build:preview`.
2. Отправьте содержимое `.next-preview` в ветку `gh-pages`.
3. Дождитесь сборки на вкладке **Actions** (workflow `pages build and deployment`) или в **Settings → Pages**.

### Автоматическая сборка (опционально)

Шаблон для GitHub Actions лежит в `docs/github-pages-workflow.yml`. Чтобы перейти на автоматическую сборку:

1. Скопируйте шаблон в `.github/workflows/deploy-preview.yml`.
2. Убедитесь, что у GitHub-токена, которым вы добавляете файл, есть право `workflow`.
3. В **Settings → Pages → Build and deployment** выберите **Source: GitHub Actions**.
4. После push в `main` workflow будет собирать и публиковать preview.

Workflow сам определяет `basePath` и `baseUrl` через `actions/configure-pages`; вручную задавать их в GitHub не нужно. Пока используется публикация из ветки `gh-pages`, этот workflow не активен.

## Локальная проверка

```powershell
npm run build:preview
```

Скрипт:

1. переносит `src/app/api` во временную папку;
2. собирает статический экспорт в `.next-preview`;
3. добавляет `.nojekyll`;
4. исправляет пути шрифтов с учётом `basePath`;
5. возвращает API-маршрут на место.

Для просмотра локально нужно отдать `.next-preview` по пути `/deco_site/`. Например, можно создать папку с junction `deco_site → .next-preview` и запустить:

```powershell
python -m http.server 4200 --directory .preview-serve
```

Затем открыть `http://127.0.0.1:4200/deco_site/`.

## Ограничения

- GitHub Pages не запускает серверный код, поэтому заявки, CRM и production-почта в preview не работают.
- Preview-ссылка публичная; не отправляйте туда реальные персональные данные.
- GitHub Pages может работать из России нестабильно. Для показа дизайна это допустимо, для production — нет.
- Для production-запуска нужен российский хостинг с Node.js, новый домен и новый счётчик Метрики; см. [`PRE-LAUNCH.md`](../PRE-LAUNCH.md).

## Проверка после деплоя

- Главная, страницы услуг, портфолио, орнаменты, контакты и документы открываются.
- В адресах изображений и шрифтов присутствует `/deco_site/`.
- На страницах есть `noindex, nofollow`.
- Кнопка формы не отправляет заявку.
- Яндекс Метрика не загружается.
- Юридические PDF открываются.
