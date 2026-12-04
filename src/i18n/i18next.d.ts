import 'i18next'
import type ruBase from './locales/ru/base'
import type ruLanding from './locales/ru/landing'

// Типизация ключей t(): опечатка в ключе — ошибка компиляции.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: typeof ruBase & typeof ruLanding }
  }
}
