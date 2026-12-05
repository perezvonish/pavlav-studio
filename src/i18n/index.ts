import { createInstance, type i18n as I18n, type Resource } from 'i18next'
import { initReactI18next } from 'react-i18next'
// Здесь только общие тексты и заглушка; тексты лендинга лежат в ./landing.ts и подключаются вместе с ним
import en from './locales/en/base'
import ru from './locales/ru/base'
import uz from './locales/uz/base'

export const languages = ['ru', 'uz', 'en'] as const
export type Language = (typeof languages)[number]
export const defaultLanguage: Language = 'ru'

/** Ключ localStorage, где хранится язык, выбранный переключателем (читает и скрипт в index.html) */
export const LANGUAGE_STORAGE_KEY = 'pavlav-lang'

/** Адрес страницы каждого языка: русский — корень, остальные — /uz/, /en/ */
export const languagePath: Record<Language, string> = { ru: '/', uz: '/uz/', en: '/en/' }

/** Строка → поддерживаемый язык (иначе русский) */
export function toLanguage(value: string | undefined): Language {
  return languages.find((l) => l === value) ?? defaultLanguage
}

/** Язык по адресу страницы */
export function languageFromPath(pathname: string): Language {
  return toLanguage(pathname.split('/')[1])
}

/** Локаль для форматирования чисел: в Узбекистане разряды отделяют пробелом (550 000), как в русском */
export const numberLocale: Record<Language, string> = { ru: 'ru-RU', uz: 'ru-RU', en: 'en-US' }

/** Для og:locale */
export const ogLocale: Record<Language, string> = { ru: 'ru_RU', uz: 'uz_UZ', en: 'en_US' }

const baseResources = { ru, uz, en }

/**
 * Отдельный экземпляр i18next на страницу: и в браузере, и при пререндере на сервере.
 * Язык задаётся адресом, ресурсы — синхронно, поэтому первый рендер совпадает с готовым HTML.
 */
export function createI18n(lng: Language, extra?: Record<Language, object>): I18n {
  const i18n = createInstance()
  const resources: Resource = {}
  for (const l of languages) resources[l] = { translation: baseResources[l] }

  void i18n.use(initReactI18next).init({
    lng,
    resources,
    supportedLngs: languages,
    fallbackLng: defaultLanguage,
    initAsync: false,
    interpolation: { escapeValue: false },
    // Пустая строка в словаре — осознанно пусто (напр. верхняя строка штампа), а не «нет перевода»
    returnEmptyString: true,
  })

  if (extra) {
    for (const l of languages) i18n.addResourceBundle(l, 'translation', extra[l], true, true)
  }
  return i18n
}

/** Запомнить выбор языка: при следующем заходе на главную откроется он */
export function saveLanguage(lng: Language) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lng)
  } catch {
    // приватный режим и т. п. — язык просто не запомнится
  }
}
