// Настройки сайта — меняются в одном месте.

export type GoatId = 'b' | 'm' | 's'

/** Имена и описания козочек — в переводах: src/i18n/locales/*.ts → goats.items.<id> */
export interface Goat {
  /** Используется в deep link: ?start=preorder_b1_m0_s2 */
  id: GoatId
  /** Фото 4:5; пока нет — показывается заглушка */
  photo?: string
}

const goats: Goat[] = [{ id: 'b' }, { id: 'm' }, { id: 's' }]

export const config = {
  // true — сайт закрыт: на любой странице показывается только заглушка «Скоро открытие»
  comingSoon: true,

  // Адрес сайта без слеша в конце — для canonical, hreflang, sitemap и превью в соцсетях
  siteUrl: 'https://pavlav.studio',
  siteName: 'Pavlav Studio',

  // Тег Google (Аналитика) — только в собранном сайте, не в npm run dev. Пустая строка — без счётчика
  googleTagId: 'GTM-PMLHHFX5',

  botUsername: 'pavlav_studio_bot', // Telegram-бот для предзаказа (без @)
  channelUsername: 'pavlav_studio', // Telegram-канал (без @)
  instagramUsername: 'pavlav.st',

  pricePerGoat: 550_000, // сум
  prepaymentShare: 0.5, // 50%
  maxPerGoat: 9, // максимум штук одной козочки в форме
  makingDays: '3–5',

  // Таймер до Нового года — по ташкентскому времени (UTC+5)
  newYearAt: '2027-01-01T00:00:00+05:00',

  goats,
}

const clean = (s: string) => s.replace(/^@/, '').trim()

export const handles = {
  bot: clean(config.botUsername),
  channel: clean(config.channelUsername),
  instagram: clean(config.instagramUsername),
}

export const links = {
  bot: `https://t.me/${handles.bot}`,
  channel: `https://t.me/${handles.channel}`,
  instagram: `https://instagram.com/${handles.instagram}`,
}
