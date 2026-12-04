import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
// Здесь только общие тексты и заглушка; тексты лендинга подключает ./landing.ts
import en from './locales/en/base'
import ru from './locales/ru/base'
import uz from './locales/uz/base'

export const languages = ['ru', 'uz', 'en'] as const
export type Language = (typeof languages)[number]

/** Ключ localStorage, где хранится язык, выбранный переключателем */
export const LANGUAGE_STORAGE_KEY = 'pavlav-lang'

/** Локаль для форматирования чисел: в Узбекистане разряды отделяют пробелом (550 000), как в русском */
export const numberLocale: Record<Language, string> = { ru: 'ru-RU', uz: 'ru-RU', en: 'en-US' }

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ru: { translation: ru },
      uz: { translation: uz },
      en: { translation: en },
    },
    supportedLngs: languages,
    nonExplicitSupportedLngs: true, // uz-UZ, en-GB → uz, en
    load: 'languageOnly',
    fallbackLng: 'ru',
    detection: {
      // Сначала явный выбор пользователя, иначе язык браузера; запасной — русский.
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      // Автоопределённый язык не запоминаем — сохраняет только переключатель (см. setLanguage).
      caches: [],
    },
    interpolation: { escapeValue: false },
    // Пустая строка в словаре — осознанно пусто (напр. верхняя строка штампа), а не «нет перевода»
    returnEmptyString: true,
  })

const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng
}
syncHtmlLang(i18n.resolvedLanguage ?? 'ru')
i18n.on('languageChanged', () => syncHtmlLang(i18n.resolvedLanguage ?? 'ru'))

/** Сменить язык по выбору пользователя и запомнить его */
export function setLanguage(lng: Language) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lng)
  } catch {
    // приватный режим и т. п. — язык просто не запомнится
  }
  void i18n.changeLanguage(lng)
}

export default i18n
