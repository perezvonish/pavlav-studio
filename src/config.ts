// Настройки сайта — меняются в одном месте.

export type GoatId = 'b' | 'm' | 's'

export interface Goat {
  /** Используется в deep link: ?start=preorder_b1_m0_s2 */
  id: GoatId
  name: string
  /** Винительный падеж — для подписей кнопок «Убрать Черничку» */
  nameAcc: string
  description: string
  /** Фото 4:5; пока нет — показывается заглушка */
  photo?: string
}

const goats: Goat[] = [
  { id: 'b', name: 'Черничка', nameAcc: 'Черничку', description: '[Короткое описание: костюм, характер, рост]' },
  { id: 'm', name: 'Матча', nameAcc: 'Матчу', description: '[Короткое описание: костюм, характер, рост]' },
  { id: 's', name: 'Клубничка', nameAcc: 'Клубничку', description: '[Короткое описание: костюм, характер, рост]' },
]

export const config = {
  // true — сайт закрыт: на любой странице показывается только заглушка «Скоро открытие»
  comingSoon: false,

  botUsername: 'pavlav_studio_bot', // Telegram-бот для предзаказа (без @)
  channelUsername: 'pavlav_studio', // Telegram-канал (без @)
  instagramUsername: 'pavlav.studio',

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
