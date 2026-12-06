import type { LandingDictionary } from '../../types'

const landing: LandingDictionary = {
  meta: {
    title: 'Pavlav Studio — FANFARE 26/27 collection: handmade goats for the Year of the Goat',
    description:
      'The first New Year collection by Pavlav Studio: curly handmade goats Blueberry, Matcha and Strawberry for the Year of the Goat 2027. Pre-order in Telegram',
  },
  header: {
    cta: 'Pre-order',
    ctaShort: '',
  },
  hero: {
    badge: 'New Year collection 26/27',
    subtitle: 'Fanfare, please! Goats for the Year of the Goat',
    lead: '<b>Blueberry</b>, <m>Matcha</m> and <s>Strawberry</s> are curly goats in party hats and fluffy ruffled collars<br/>We make each one by hand, unhurried, so she can welcome 2027 together with you',
    cta: 'Pre-order now',
    photoAlt: 'Blueberry, Matcha and Strawberry in party hats in front of a Christmas tree',
    stampTop: 'symbol of',
    stampBottom: '',
  },
  countdown: {
    eyebrow: 'Year of the Fire Goat',
    title: 'Time left until 2027',
    done: 'Happy Year of the Goat!',
    storyLabel: 'Pavlav Studio on Instagram: the goats on stage by the Christmas tree',
    storyTime: '2h',
    storyMessage: 'Send message',
  },
  timer: {
    days_one: 'day',
    days_other: 'days',
    hours_one: 'hour',
    hours_other: 'hours',
    minutes_one: 'minute',
    minutes_other: 'minutes',
    seconds_one: 'second',
    seconds_other: 'seconds',
  },
  goats: {
    eyebrow: 'first collection',
    title: 'Meet the cast',
    viewFull: 'full height',
    viewCollar: 'collar',
    viewHat: 'party hat',
    nextPhoto: 'Next photo: {{name}}',
    reserve: 'Reserve',
    items: {
      b: {
        name: 'Blueberry',
        nameAcc: 'Blueberry',
        description: 'A snow-white curly goat in blue diamonds: a fluffy tulle collar and a party hat with a blue ruffle',
      },
      m: {
        name: 'Matcha',
        nameAcc: 'Matcha',
        description: 'A gentle curly goat in green check: a collar with white tulle and a party hat with a fluffy pompom',
      },
      s: {
        name: 'Strawberry',
        nameAcc: 'Strawberry',
        description: 'A pink curly goat in a strawberry outfit: a collar with red tulle and a party hat with a berry pompom',
      },
    },
  },
  preorder: {
    eyebrow: 'FANFARE 26/27 collection',
    title: 'Pre-orders are open',
    step1: 'Choose your goats',
    step2: 'Tap “Continue in Telegram”',
    step3: 'Send the message to our manager and pay the deposit',
    factPrice: 'UZS per goat',
    factPrepay: 'deposit',
    factDays: 'days to make',
    legend: 'Choose goats and quantities',
    remove: 'Remove {{name}}',
    add: 'Add {{name}}',
    selected: 'Selected',
    count_one: '{{count}} goat',
    count_other: '{{count}} goats',
    total: 'Total',
    prepay: '{{percent}} deposit',
    cta: 'Continue in Telegram',
    empty: 'Add at least one goat',
    message: {
      intro: 'Hello! I’d like to pre-order:',
      line: '{{name}} — {{count}} pcs',
      total: 'Total: {{count}}, {{sum}}',
      prepay: '{{percent}} deposit: {{sum}}',
      empty: 'Hello! I’d like to pre-order a goat',
    },
  },
  mobileCta: 'Reserve a goat',
}

export default landing
