import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { languages, numberLocale, type Language } from '.'

/** Текущий язык (реактивно) и форматирование чисел/денег под него */
export function useLocale() {
  const { t, i18n } = useTranslation()
  const resolved = i18n.resolvedLanguage as Language | undefined
  const lng: Language = resolved && languages.includes(resolved) ? resolved : 'ru'

  const formatter = new Intl.NumberFormat(numberLocale[lng], { maximumFractionDigits: 0 })
  const num = (n: number) => formatter.format(Math.round(n))
  const money = (n: number) => `${num(n)} ${t('common.currency')}`

  return { lng, t, num, money }
}

/** Заголовок и описание страницы на текущем языке */
export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
