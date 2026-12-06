# Pavlav Studio

Сайт студии Pavlav (https://pavlav.studio): лендинг коллекции FANFARE 26/27 (козочки ручной работы к году Козы 2027) с предзаказом,
юридические документы и заглушка «скоро открытие».

Стек: React 19 + TypeScript, Vite, Tailwind CSS v4, react-i18next; страницы пререндерятся в готовый HTML при сборке.

```bash
npm install
npm run dev      # разработка (без пререндера)
npm run build    # сборка + пререндер в dist/
npm run preview  # просмотр сборки
npm run lint     # oxlint
```

## Сборка

`npm run build` делает четыре шага:

1. `tsc -b` — проверка типов (в т. ч. полноты переводов);
2. `vite build` — код для браузера;
3. `vite build --ssr src/entry-server.tsx` — та же вёрстка для Node;
4. `scripts/prerender.mjs` — готовый HTML для каждой страницы каждого языка (`/`, `/terms`, `/uz/`, `/uz/terms`…) и `404.html`,
   плюс `robots.txt` и `sitemap.xml`. В браузере страница «оживает» (hydrate) поверх готового HTML.

## Деплой (Dokploy)

`Dockerfile` собирает сайт (Node 24) и отдаёт статику через nginx на порту **80** (`nginx.conf`):
файлы из `/assets/` кешируются навсегда, шрифты — на месяц, иконки и превью — на неделю,
страницы — без кеша; неизвестный адрес — ответ 404 со страницей `404.html`.

В Dokploy: Application → Provider — GitHub-репозиторий, Build Type — **Dockerfile** (путь `Dockerfile`),
Domains — `pavlav.studio` с Container Port **80** и HTTPS. Если подключаете `www.pavlav.studio` —
сделайте с него 301-редирект на `pavlav.studio` (одна версия сайта для поисковиков).

Проверить локально:

```bash
docker build -t pavlav-studio .
docker run --rm -p 8080:80 pavlav-studio   # http://localhost:8080
```

## Страницы

| Адрес (ru / uz / en) | Файл | Что это |
|---|---|---|
| `/` · `/uz/` · `/en/` | `src/pages/Landing.tsx` | лендинг: первый экран FANFARE, отсчёт до 2027 и «сторис», козочки с галереей, форма предзаказа |
| те же | `src/pages/Soon.tsx` | заглушка «скоро открытие» (вместо лендинга при `comingSoon: true`) |
| `/terms` · `/uz/terms` · `/en/terms` | `src/pages/Legal.tsx` | пользовательское соглашение (публичная оферта) |
| `/privacy` … | то же | политика конфиденциальности |
| `/cookies` … | то же | политика cookie |
| `/self-employed` … | то же | статус самозанятого со ссылкой на справку my.soliq.uz |

Адреса — `src/routes.ts`. При сборке страница `/terms` становится файлом `terms.html`, а nginx отдаёт её
по адресу без `.html` (`try_files $uri $uri.html`).

Переключатель — `comingSoon` в `src/config.ts`:

- `true` — сайт закрыт: вместо лендинга на `/`, `/uz/`, `/en/` заглушка с `noindex`, без `sitemap.xml`.
  Код и тексты лендинга в сборку не попадают вовсе (константа `__COMING_SOON__` в `vite.config.ts`).
  Юридические страницы остаются: на них ссылается плашка cookie;
- `false` — лендинг (код грузится отдельным чанком), все страницы открыты для индексации.

## Где что лежит

```
src/config.ts              — адрес сайта, Telegram менеджера/канала, Instagram, телефон, реквизиты, тег Google, цена, срок, дата НГ
src/routes.ts              — адреса страниц и файлы пререндера
src/seo.ts                 — SEO-теги <head>, JSON-LD, robots.txt, sitemap.xml
src/entry-server.tsx       — рендер страниц в HTML для пререндера
src/main.tsx, src/App.tsx  — запуск в браузере, общая обёртка страниц (i18n, плашка cookie)
src/i18n/locales/<язык>/   — тексты: base.ts (общие, футер, плашка cookie, юр. страницы, заглушка), landing.ts (лендинг); ru — эталон
src/legal/<язык>/          — тексты документов (terms, privacy, cookies, self-employed); тип — src/legal/types.ts
src/lib/media.ts           — фото козочек и первого экрана (WebP, srcset)
src/lib/consent.ts         — согласие на cookie и загрузка тега Google
src/index.css              — Tailwind, шрифт Gilroy, дизайн-токены (@theme), фестон, container-page
src/components/            — шапка/футер, выпадашка языка, плашка cookie, иконки, кнопки
src/components/landing/    — секции лендинга: шапка, первый экран, отсчёт со «сторис», козочки, предзаказ, липкая кнопка
src/assets/                — логотипы, фото (WebP 2 ширины), фоны, видео «сторис»
public/fonts/              — Gilroy 400–800 (WOFF2)
public/                    — og-image.jpg, иконки, site.webmanifest
scripts/prerender.mjs      — пререндер (часть npm run build)
scripts/generate-seo-images.py — пересобрать og-image.jpg (логотип + фото козочек) и иконки (Pillow)
```

Брейкпоинты макета: `max-sm:` — телефон (≤640px), `max-md:` — планшет (≤900px); до 360px кнопка «Предзаказ»
в шапке скрыта (есть липкая кнопка внизу). Стиль текстов — без точки в конце абзацев, подписей и заголовков.

Фото: исходники JPEG из макета перегнаны в WebP двух ширин (540/1080 и 450/900, аватарки 120px), например:
`ffmpeg -i in.jpg -vf "scale=540:-2:flags=lanczos:in_range=full:out_range=limited,format=yuv420p" -c:v libwebp -quality 80 out.webp`
(без `in_range/out_range` цвета блёкнут). Фоны с зерном оставлены в JPEG — WebP его сглаживает.

## Языки

Русский, узбекский и английский. Узбекский — на новом латинском алфавите 2026 года
(28 букв: Ö, Ğ, Ş, Ç вместо oʻ, gʻ, sh, ch; ng — две буквы), закон вступает в силу 22 апреля 2027.

У каждого языка свой адрес: `/` — русский, `/uz/` — узбекский, `/en/` — английский (документы — `/uz/terms` и т. д.).
Выпадашка языка — обычные ссылки на ту же страницу в другом языке. Выбор запоминается (`localStorage`, `pavlav-lang`):
при следующем заходе на `/` посетителя перекинет на его язык. Новых посетителей и поисковых роботов
не перекидывает — по языку браузера редиректа нет.

Тексты — в `src/i18n/locales/<язык>/` и `src/legal/<язык>/`. Русский словарь — эталон: если в узбекском или английском
пропущен ключ, сборка (`tsc`) упадёт. Склонения — суффиксы i18next: `_one/_few/_many/_other` в русском, `_one/_other`
в узбекском и английском. Числа форматируются по языку: `550 000` в русском и узбекском, `550,000` в английском.

## SEO

На каждой странице (генерирует `src/seo.ts` при пререндере):

- готовый HTML с текстом страницы — поисковикам и превью не нужен JavaScript;
- `<html lang>`, `<title>`, `description`, `robots`, `canonical`;
- `hreflang` для ru / uz / en и `x-default` (→ русская версия) — у каждой страницы свои;
- Open Graph и Twitter Card с картинкой `og-image.jpg` 1200×630 — превью в Telegram, Instagram, WhatsApp;
- JSON-LD (schema.org): организация с соцсетями, сайт, страница, а на лендинге три козочки — `Product`
  с фото, описанием, ценой в UZS и статусом «предзаказ»;
- иконки: `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`;
- `robots.txt` и `sitemap.xml` со всеми страницами и их языковыми версиями.

После запуска (comingSoon: false) — добавить сайт в [Google Search Console](https://search.google.com/search-console)
и [Яндекс Вебмастер](https://webmaster.yandex.ru) и отправить там `https://pavlav.studio/sitemap.xml`.

## Cookie и аналитика

Политика cookie обещает: до согласия аналитика не загружается. Поэтому тег Google (`googleTagId` в `config.ts`,
`GTM-…` или `G-…`) не стоит в `<head>`, а подключается из `src/lib/consent.ts` только после «Хорошо» в плашке.
Выбор — в `localStorage['pavlav-cookie-consent']` (`all` / `necessary`). Кнопка «Настройки cookie» в футере
показывает плашку снова; отказ после согласия стирает cookie `_ga*` и перезагружает страницу.
В `npm run dev` тег не грузится вовсе.

## Предзаказ → Telegram

Форма собирает количество каждой козочки (0–9). Кнопка «Продолжить в Telegram» ведёт в личку менеджера
(`managerUsername`) с готовым текстом на языке страницы: `https://t.me/pavlav_admin?text=…`, например

```
Здравствуйте! Хочу оформить предзаказ:
Черничка — 1 шт
Клубничка — 2 шт
Итого: 3 козочки, 1 650 000 сум
Предоплата 50%: 825 000 сум
```

`?text=` работает только для личных аккаунтов, не для ботов. Шаблоны — `preorder.message` в `landing.ts`.

## Что осталось сделать

1. Вычитать узбекские и английские тексты носителю, юридические документы — юристу (включая переводы).
2. Лицензия на Gilroy для веба (или замена, например на Manrope).
3. Проверить ссылку `t.me/pavlav_admin?text=` на iOS и Android (приложение и веб).
4. Search Console и Яндекс Вебмастер — после запуска (см. «SEO»).