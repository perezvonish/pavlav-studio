import type { BaseDictionary } from '../../types'

const base: BaseDictionary = {
  meta: {
    soonTitle: 'Pavlav Studio — opening soon',
    soonDescription:
      'The first New Year collection by Pavlav Studio: curly handmade goats Blueberry, Matcha and Strawberry for the Year of the Goat 2027',
  },
  common: {
    logoAlt: 'PAVLAV',
    homeLabel: 'Home',
    currency: 'UZS',
    language: 'Language',
    languageLabel: 'Language: {{name}}',
    languageHint: {
      ru: 'Russian',
      uz: 'Uzbek',
      en: 'English',
    },
  },
  cookie: {
    title: 'We use cookies',
    text: 'The site remembers a few small things to work faster and more smoothly',
    more: 'Learn more',
    accept: 'OK',
    decline: 'Decline',
  },
  footer: {
    about: 'Pavlav Studio is a handmade studio. We make things you’ll want to keep',
    navHeading: 'Site',
    navLabel: 'Navigation',
    navGoats: 'Goats',
    navPreorder: 'Pre-order',
    navWrite: 'Message us',
    contactsHeading: 'Contacts',
    channelLabel: 'Telegram channel @{{channel}}',
    channelHint: 'channel',
    call: 'Call {{phone}}',
    city: 'Tashkent',
    docsHeading: 'Documents',
    terms: 'User Agreement',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    selfEmployed: 'Self-employment certificate',
    cookieSettings: 'Cookie settings',
    rights: '© {{year}} Pavlav Studio. All rights reserved',
    location: 'Tashkent, Republic of Uzbekistan',
    seller: 'Self-employed individual: {{name}} · PINFL {{pinfl}}',
  },
  legal: {
    titleSuffix: 'Pavlav Studio',
    back: 'Back to site',
    backMore: ' with the goats',
    toc: 'Contents',
    docs: 'Documents',
    tabs: {
      terms: 'Agreement',
      privacy: 'Privacy',
      cookies: 'Cookies',
      'self-employed': 'Certificate',
    },
    certificate: 'Self-employment certificate',
    certificateHint: 'Open on my.soliq.uz',
    phone: 'Phone',
    channel: 'Telegram channel',
    instagram: 'Instagram',
  },
  soon: {
    eyebrow: 'opening soon',
    title: 'The curtain is rising',
  },
}

export default base
