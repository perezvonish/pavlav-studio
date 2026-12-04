// Узбекский, новый латинский алфавит 2026 года (28 букв): Ö ö, Ğ ğ, Ş ş, Ç ç вместо oʻ, gʻ, sh, ch;
// ng — две буквы; тутук белгиси — ’ (U+2019). Все эти знаки есть в шрифте Gilroy.
import type { BaseDictionary } from '../../types'

const base: BaseDictionary = {
  meta: {
    soonTitle: 'Pavlav Studio — tez orada oçilamiz',
    soonDescription: 'Pavlav Studio sayti tez orada oçiladi. Biz Telegram va Instagramda aloqadamiz.',
  },
  common: {
    logoAlt: 'PAVLAV',
    currency: 'söm',
    language: 'Til',
  },
  soon: {
    eyebrow: 'tez orada oçilamiz',
    title: 'Parda tez orada kötariladi',
    line1: 'Sayt juda tez orada oçiladi.',
    line2: 'Hozirça biz bilan Telegram va\u00a0Instagramda boğlanişingiz mumkin.',
    cta: 'Telegramda oldindan buyurtma',
  },
}

export default base
