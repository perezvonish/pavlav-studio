// Настройки сайта — меняются в одном месте.
// Файл читает и vite.config.ts (в Node), поэтому здесь нельзя импортировать картинки и прочие ассеты.

export type GoatId = 'b' | 'm' | 's'

/** Имена и описания козочек — в переводах: src/i18n/locales/<язык>/landing.ts → goats.items.<id>; фото — src/lib/media.ts */
export const goatIds: GoatId[] = ['b', 'm', 's']

export const config = {
  // true — сайт закрыт: вместо лендинга заглушка «Скоро открытие» (юридические страницы остаются)
  comingSoon: false,

  // Адрес сайта без слеша в конце — для canonical, hreflang, sitemap и превью в соцсетях
  siteUrl: 'https://pavlav.studio',
  siteName: 'Pavlav Studio',

  // Тег Google (GTM-… или G-…). Загружается только в собранном сайте и только после согласия
  // в плашке cookie (src/lib/consent.ts). Пустая строка — без счётчика
  googleTagId: 'GTM-PMLHHFX5',

  managerUsername: 'pavlav_admin', // Telegram менеджера: сюда ведёт предзаказ (личка, текст через ?text=)
  channelUsername: 'pavlav_studio', // Telegram-канал (без @)
  instagramUsername: 'pavlav.st',
  phone: '+998 90 333 70 26',

  // Реквизиты самозанятого — в футере и на странице «Статус самозанятого»
  sellerName: 'ALEKSANDROVA XRISTINA PAVLOVNA',
  sellerPinfl: '62603006780011',
  // Справка о самозанятости на my.soliq.uz
  selfEmployedUrl: 'https://my.soliq.uz/selfemployment/get-document/3216e933-6818-4f96-b89d-0a988beac32f',

  pricePerGoat: 550_000, // сум
  prepaymentShare: 0.5, // 50%
  maxPerGoat: 9, // максимум штук одной козочки в форме
  makingDays: '3–5',

  // Таймер до Нового года — по ташкентскому времени (UTC+5)
  newYearAt: '2027-01-01T00:00:00+05:00',
}

const clean = (s: string) => s.replace(/^@/, '').trim()

export const handles = {
  manager: clean(config.managerUsername),
  channel: clean(config.channelUsername),
  instagram: clean(config.instagramUsername),
}

export const links = {
  manager: `https://t.me/${handles.manager}`,
  channel: `https://t.me/${handles.channel}`,
  instagram: `https://instagram.com/${handles.instagram}`,
  phone: `tel:${config.phone.replace(/[^\d+]/g, '')}`,
}
