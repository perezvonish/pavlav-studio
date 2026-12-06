// Узбекский, новый латинский алфавит 2026 года — см. ./base.ts
import type { LandingDictionary } from '../../types'

const landing: LandingDictionary = {
  meta: {
    title: 'Pavlav Studio — FANFARE 26/27 kolleksiyasi: Eçki yiliga qölda yasalgan eçkiçalar',
    description:
      'Pavlav Studio’ning birinçi Yangi yil kolleksiyasi: 2027-yil Eçki yiliga qölda yasalgan jingalak eçkiçalar Çerniçka, Matça va Klubniçka. Telegramda oldindan buyurtma',
  },
  header: {
    cta: 'Oldindan buyurtma',
    // «Oldindan buyurtma» не помещается в шапку телефона
    ctaShort: 'Buyurtma',
  },
  hero: {
    badge: 'Yangi yil kolleksiyasi 26/27',
    subtitle: 'Fanfaralar, marhamat! Eçki yiliga eçkiçalar',
    lead: '<b>Çerniçka</b>, <m>Matça</m> va <s>Klubniçka</s> — bayramona qalpoqça va haşamatli yoqa taqqan jingalak eçkiçalar<br/>Har birini qölda, şoşilmasdan yasaymiz — 2027-yilni siz bilan birga kutib olişi uçun',
    cta: 'Oldindan buyurtma beriş',
    photoAlt: 'Qalpoqça kiygan Çerniçka, Matça va Klubniçka Yangi yil arçasi fonida',
    stampTop: '',
    stampBottom: 'yil ramzi',
  },
  countdown: {
    eyebrow: 'Olovli Eçki yili',
    title: '2027-yilgaça qoldi',
    done: 'Eçki yili muborak!',
    storyLabel: 'Pavlav Studio Instagramda: arça yonidagi sahnada eçkiçalar',
    storyTime: '2 soat',
    storyMessage: 'Xabar yuboriş',
  },
  timer: {
    days_one: 'kun',
    days_other: 'kun',
    hours_one: 'soat',
    hours_other: 'soat',
    minutes_one: 'daqiqa',
    minutes_other: 'daqiqa',
    seconds_one: 'soniya',
    seconds_other: 'soniya',
  },
  goats: {
    eyebrow: 'birinçi kolleksiya',
    title: 'Tanişing',
    viewFull: 'töliq böyi',
    viewCollar: 'yoqa',
    viewHat: 'qalpoqça',
    nextPhoto: 'Keyingi surat: {{name}}',
    reserve: 'Bron qiliş',
    items: {
      b: {
        name: 'Çerniçka',
        nameAcc: 'Çerniçkani',
        description: 'Havorang rombli libos kiygan oppoq jingalak: fatinli haşamatli yoqa va kök burmali qalpoqça',
      },
      m: {
        name: 'Matça',
        nameAcc: 'Matçani',
        description: 'Yaşil katakli libos kiygan nozik jingalak: oq fatinli yoqa va yumşoq popukli qalpoqça',
      },
      s: {
        name: 'Klubniçka',
        nameAcc: 'Klubniçkani',
        description: 'Qulupnay libosidagi puşti jingalak: qizil fatinli yoqa va rezavor popukli qalpoqça',
      },
    },
  },
  preorder: {
    eyebrow: 'FANFARE 26/27 kolleksiyasi',
    title: 'Oldindan buyurtma oçiq',
    step1: 'Eçkiçalarni tanlang',
    step2: '«Telegramda davom etiş» tugmasini bosing',
    step3: 'Menejerga xabar yuboring va oldindan tölovni amalga oşiring',
    factPrice: 'söm — bitta eçkiça',
    factPrepay: 'oldindan tölov',
    factDays: 'kunda tayyorlanadi',
    legend: 'Eçkiçalar va ularning sonini tanlang',
    remove: '{{name}} olib taşlaş',
    add: '{{name}} qöşiş',
    selected: 'Tanlandi',
    count_one: '{{count}} ta eçkiça',
    count_other: '{{count}} ta eçkiça',
    total: 'Summa',
    prepay: 'Oldindan tölov {{percent}}',
    cta: 'Telegramda davom etiş',
    empty: 'Kamida bitta eçkiça qöşing',
    message: {
      intro: 'Assalomu alaykum! Oldindan buyurtma bermoqçiman:',
      line: '{{name}} — {{count}} ta',
      total: 'Jami: {{count}}, {{sum}}',
      prepay: 'Oldindan tölov {{percent}}: {{sum}}',
      empty: 'Assalomu alaykum! Eçkiçaga oldindan buyurtma bermoqçiman',
    },
  },
  mobileCta: 'Eçkiçani bron qiliş',
}

export default landing
