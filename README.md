# Pavlav Studio

Сайт студии Pavlav: лендинг предзаказа козочек ручной работы к году Козы 2027 и заглушка «скоро открытие».

Стек: React 19 + TypeScript, Vite, Tailwind CSS v4.

```bash
npm install
npm run dev      # разработка
npm run build    # сборка в dist/
npm run preview  # просмотр сборки
npm run lint     # oxlint
```

## Деплой (Dokploy)

`Dockerfile` собирает сайт (Node 24) и отдаёт статику через nginx на порту **80** (`nginx.conf`):
файлы из `/assets/` кешируются навсегда, шрифты — на месяц, страница — без кеша, любой путь отдаёт `index.html`.

В Dokploy: Application → Provider — GitHub-репозиторий, Build Type — **Dockerfile** (путь `Dockerfile`),
Domains — домен с Container Port **80** и HTTPS.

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

- `true` — сайт закрыт: показывается только заглушка, заголовок и описание страницы меняются на заглушечные, добавляется `noindex`;
- `false` — показывается лендинг.

## Где что лежит

```
src/config.ts              — ники Telegram/Instagram, цена, предоплата, срок, дата НГ, список козочек
src/index.css              — Tailwind, шрифт Gilroy, дизайн-токены (@theme), фестон, container-page
src/components/ui.tsx      — кнопка, eyebrow, заголовок секции, фото/заглушка 4:5
src/components/landing/    — секции лендинга: шапка, первый экран, блок 2027 с таймером, козочки, предзаказ, футер, липкая кнопка
src/lib/                   — склонения и формат денег, таймер, цвета-заливки
src/assets/img/            — логотипы и фирменные фактуры
public/fonts/              — Gilroy 400–800 (WOFF2)
```

Брейкпоинты макета: `max-sm:` — телефон (≤640px), `max-md:` — планшет (≤900px).

## Предзаказ → Telegram

Форма собирает количество каждой козочки (0–9) и открывает бота:
`https://t.me/<botUsername>?start=preorder_b1_m0_s2` (`b` — Черничка, `m` — Матча, `s` — Клубничка).
Имя, город, доставку и предоплату собирает бот.

## Что осталось сделать

1. Фото 4:5: поле `photo` у козочек в `config.ts` и `src` у фото на первом экране (`Hero.tsx`).
2. Тексты в квадратных скобках: описания козочек, `[ТЕЛЕФОН]`, `[ГОРОД]`, `[ФИО]`, `[НОМЕР]`.
3. Лицензия на Gilroy (или замена, например на Manrope).
4. Open Graph-картинка и мета-теги для превью в Telegram/Instagram.
5. Бот: обработка `start=preorder_…`.
