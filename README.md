# Pavlav Studio

Сайт студии Pavlav (https://pavlav.studio): лендинг предзаказа козочек ручной работы к году Козы 2027
и заглушка «скоро открытие».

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
4. `scripts/prerender.mjs` — готовый HTML для каждого языка (`/`, `/uz/`, `/en/`) и `404.html`,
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

| Файл | Что это |
|---|---|
| `src/pages/Landing.tsx` | лендинг предзаказа (адаптив 320–1920+) |
| `src/pages/Soon.tsx` | заглушка «скоро открытие» |

Переключатель — `comingSoon` в `src/config.ts`:

- `true` — сайт закрыт: на всех адресах только заглушка с `noindex`, без `sitemap.xml`.
  Код и тексты лендинга в сборку не попадают вовсе (константа `__COMING_SOON__` в `vite.config.ts`);
- `false` — лендинг (код грузится отдельным чанком), страницы открыты для индексации.

## Где что лежит

```
src/config.ts              — адрес сайта, ники Telegram/Instagram, цена, предоплата, срок, дата НГ, козочки (id, фото)
src/seo.ts                 — SEO-теги <head>, JSON-LD, robots.txt, sitemap.xml
src/entry-server.tsx       — рендер страницы в HTML для пререндера
src/main.tsx               — запуск в браузере
src/i18n/locales/<язык>/   — тексты: base.ts (общие + заглушка), landing.ts (лендинг); ru — эталон
src/i18n/index.ts          — настройка i18next, адреса языков
src/i18n/landing.ts        — тексты лендинга (подключаются только вместе с ним)
src/index.css              — Tailwind, шрифт Gilroy, дизайн-токены (@theme), фестон, container-page
src/components/ui.tsx      — кнопка, eyebrow, заголовок секции, фото/заглушка 4:5
src/components/landing/    — секции лендинга: шапка, первый экран, блок 2027 с таймером, козочки, предзаказ, футер, липкая кнопка
src/lib/                   — таймер, цвета-заливки, склейка классов
src/assets/img/            — логотипы и фирменные фактуры
public/fonts/              — Gilroy 400–800 (WOFF2)
public/                    — og-image.jpg, иконки, site.webmanifest
scripts/prerender.mjs      — пререндер (часть npm run build)
scripts/generate-seo-images.py — пересобрать og-image.jpg и иконки из логотипа (Pillow)
```

Брейкпоинты макета: `max-sm:` — телефон (≤640px), `max-md:` — планшет (≤900px).

## Языки

Русский, узбекский и английский. Узбекский — на новом латинском алфавите 2026 года
(28 букв: Ö, Ğ, Ş, Ç вместо oʻ, gʻ, sh, ch; ng — две буквы), закон вступает в силу 22 апреля 2027.

У каждого языка свой адрес: `/` — русский, `/uz/` — узбекский, `/en/` — английский.
Переключатель RU / UZ / EN — обычные ссылки на эти адреса. Выбор запоминается (`localStorage`, `pavlav-lang`):
при следующем заходе на `/` посетителя перекинет на его язык. Новых посетителей и поисковых роботов
не перекидывает — по языку браузера редиректа нет.

Тексты — в `src/i18n/locales/<язык>/`. Русский словарь — эталон: если в узбекском или английском пропущен ключ,
сборка (`tsc`) упадёт. Склонения — суффиксы i18next: `_one/_few/_many/_other` в русском, `_one/_other` в узбекском и английском.
Числа форматируются по языку: `550 000` в русском и узбекском, `550,000` в английском.

## SEO

На каждой странице (генерирует `src/seo.ts` при пререндере):

- готовый HTML с текстом страницы — поисковикам и превью не нужен JavaScript;
- `<html lang>`, `<title>`, `description`, `robots`, `canonical`;
- `hreflang` для ru / uz / en и `x-default` (→ русская версия);
- Open Graph и Twitter Card с картинкой `og-image.jpg` 1200×630 — превью в Telegram, Instagram, WhatsApp;
- JSON-LD (schema.org): организация с соцсетями, сайт, страница и три козочки — `Product` с ценой в UZS
  и статусом «предзаказ». Описания и фото попадут туда сами, когда вместо заглушек появятся настоящие;
- иконки: `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`;
- `robots.txt` и `sitemap.xml` с языковыми версиями.

После запуска (comingSoon: false) — добавить сайт в [Google Search Console](https://search.google.com/search-console)
и [Яндекс Вебмастер](https://webmaster.yandex.ru) и отправить там `https://pavlav.studio/sitemap.xml`.

## Предзаказ → Telegram

Форма собирает количество каждой козочки (0–9) и открывает бота:
`https://t.me/<botUsername>?start=preorder_b1_m0_s2` (`b` — Черничка, `m` — Матча, `s` — Клубничка).
Имя, город, доставку и предоплату собирает бот.

## Что осталось сделать

1. Фото 4:5: поле `photo` у козочек в `config.ts` и `src` у фото на первом экране (`Hero.tsx`).
   С фото стоит пересобрать и `og-image.jpg` — превью с козочками заметнее, чем с логотипом.
2. Тексты в квадратных скобках (во всех трёх словарях): описания козочек, телефон, город, ФИО, ИНН.
   Узбекский и английский переводы стоит вычитать носителю.
3. Лицензия на Gilroy (или замена, например на Manrope).
4. Бот: обработка `start=preorder_…`.
5. Search Console и Яндекс Вебмастер — после запуска (см. «SEO»).
