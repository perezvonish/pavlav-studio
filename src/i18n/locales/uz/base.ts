// Узбекский, новый латинский алфавит 2026 года (28 букв): Ö ö, Ğ ğ, Ş ş, Ç ç вместо oʻ, gʻ, sh, ch;
// ng — две буквы; тутук белгиси — ’ (U+2019). Все эти знаки есть в шрифте Gilroy.
import type { BaseDictionary } from '../../types'

const base: BaseDictionary = {
  meta: {
    soonTitle: 'Pavlav Studio — tez orada oçilamiz',
    soonDescription:
      'Pavlav Studio’ning birinçi Yangi yil kolleksiyasi: 2027-yil Eçki yiliga qölda yasalgan jingalak eçkiçalar Çerniçka, Matça va Klubniçka',
  },
  common: {
    logoAlt: 'PAVLAV',
    homeLabel: 'Bosh sahifaga',
    currency: 'söm',
    language: 'Til',
    languageLabel: 'Til: {{name}}',
    languageHint: {
      ru: 'rus tili',
      uz: 'özbek tili',
      en: 'ingliz tili',
    },
  },
  cookie: {
    title: 'Biz cookie fayllaridan foydalanamiz',
    text: 'Sayt tezroq va qulayroq işlaşi uçun bir neçta mayda narsani eslab qoladi',
    more: 'Batafsil',
    accept: 'Yaxşi',
    decline: 'Rad etiş',
  },
  footer: {
    about: 'Pavlav Studio — qöl mehnati studiyasi. Asrab-avaylağingiz keladigan narsalarni yaratamiz',
    navHeading: 'Sayt',
    navLabel: 'Navigatsiya',
    navGoats: 'Eçkiçalar',
    navPreorder: 'Oldindan buyurtma',
    navWrite: 'Bizga yozing',
    contactsHeading: 'Aloqa',
    channelLabel: 'Telegram kanali @{{channel}}',
    channelHint: 'kanal',
    call: 'Qönğiroq qiliş: {{phone}}',
    city: 'Toşkent',
    docsHeading: 'Hujjatlar',
    terms: 'Foydalanuvçi kelişuvi',
    privacy: 'Maxfiylik siyosati',
    cookies: 'Cookie siyosati',
    selfEmployed: 'Özini özi band qiliş haqida ma’lumotnoma',
    cookieSettings: 'Cookie sozlamalari',
    rights: '© {{year}} Pavlav Studio. Barça huquqlar himoyalangan',
    location: 'Özbekiston Respublikasi, Toşkent',
    seller: 'Özini özi band qilgan şaxs: {{name}} · JŞŞIR {{pinfl}}',
  },
  legal: {
    titleSuffix: 'Pavlav Studio',
    back: 'Saytga',
    backMore: ' qaytiş',
    toc: 'Bölimlar',
    docs: 'Hujjatlar',
    tabs: {
      terms: 'Kelişuv',
      privacy: 'Ma’lumotlar',
      cookies: 'Cookie',
      'self-employed': 'Ma’lumotnoma',
    },
    certificate: 'Özini özi band qiliş haqida ma’lumotnoma',
    certificateHint: 'my.soliq.uz saytida oçiş',
    phone: 'Telefon',
    channel: 'Telegram kanali',
    instagram: 'Instagram',
  },
  soon: {
    eyebrow: 'tez orada oçilamiz',
    title: 'Parda kötarilmoqda',
  },
}

export default base
