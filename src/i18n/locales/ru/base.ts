// Тексты, нужные на всех страницах: общие, футер, плашка cookie, оформление юр. страниц, заглушка.
// Русский — эталон: структура остальных языков проверяется по нему (см. ../../types.ts).
// Стиль сайта — без точки в конце абзацев, подписей и заголовков.
const base = {
  meta: {
    soonTitle: 'Pavlav Studio — скоро открытие',
    soonDescription:
      'Первая новогодняя коллекция Pavlav Studio: кудрявые козочки Черничка, Матча и Клубничка ручной работы к году Козы 2027',
  },
  common: {
    logoAlt: 'ПАВЛАВ',
    homeLabel: 'На главную',
    currency: 'сум',
    language: 'Язык',
    languageLabel: 'Язык: {{name}}',
    // Подпись под названием языка в переключателе — на языке страницы
    languageHint: {
      ru: 'русский',
      uz: 'узбекский',
      en: 'английский',
    },
  },
  cookie: {
    title: 'Мы используем cookie',
    text: 'Сайт запоминает пару мелочей, чтобы работать быстрее и удобнее',
    more: 'Подробнее',
    accept: 'Хорошо',
    decline: 'Отказаться',
  },
  footer: {
    about: 'Pavlav Studio — студия ручной работы. Делаем то, что хочется беречь',
    navHeading: 'Сайт',
    navLabel: 'Навигация',
    navGoats: 'Козочки',
    navPreorder: 'Предзаказ',
    navWrite: 'Написать нам',
    contactsHeading: 'Контакты',
    channelLabel: 'Telegram-канал @{{channel}}',
    channelHint: 'канал',
    call: 'Позвонить {{phone}}',
    city: 'Ташкент',
    docsHeading: 'Документы',
    terms: 'Пользовательское соглашение',
    privacy: 'Политика конфиденциальности',
    cookies: 'Политика cookie',
    selfEmployed: 'Выписка о самозанятости',
    cookieSettings: 'Настройки cookie',
    rights: '© {{year}} Pavlav Studio. Все права защищены',
    location: 'Республика Узбекистан, Ташкент',
    seller: 'Самозанятое лицо: {{name}} · ПИНФЛ {{pinfl}}',
  },
  legal: {
    titleSuffix: 'Pavlav Studio',
    back: 'На сайт',
    backMore: ' с козочками',
    toc: 'Разделы',
    docs: 'Документы',
    tabs: {
      terms: 'Соглашение',
      privacy: 'Данные',
      cookies: 'Cookie',
      'self-employed': 'Выписка',
    },
    certificate: 'Выписка о самозанятости',
    certificateHint: 'Открыть на my.soliq.uz',
    phone: 'Телефон',
    channel: 'Telegram-канал',
    instagram: 'Instagram',
  },
  soon: {
    eyebrow: 'скоро открытие',
    title: 'Занавес поднимается',
  },
}

export default base
