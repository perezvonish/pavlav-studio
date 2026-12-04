import type ruBase from './locales/ru/base'
import type ruLanding from './locales/ru/landing'

type PluralExtra = `${string}_few` | `${string}_many`

/**
 * Словарь другого языка повторяет структуру русского: пропущенный или лишний ключ — ошибка компиляции.
 * Формы _few/_many нужны только русскому (в узбекском и английском — лишь _one/_other), поэтому они необязательны.
 */
export type Dictionary<T> = {
  [K in keyof T as K extends PluralExtra ? never : K]: T[K] extends string ? string : Dictionary<T[K]>
} & {
  [K in keyof T as K extends PluralExtra ? K : never]?: string
}

/** Общие тексты и заглушка — грузятся всегда */
export type BaseDictionary = Dictionary<typeof ruBase>
/** Тексты лендинга — грузятся только вместе с ним */
export type LandingDictionary = Dictionary<typeof ruLanding>
