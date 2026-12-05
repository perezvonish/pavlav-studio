import { useTranslation } from 'react-i18next'
import { defaultLanguage, languages, numberLocale, type Language } from '.'

/** Текущий язык и форматирование чисел/денег под него */
export function useLocale() {
  const { t, i18n } = useTranslation()
  const current = i18n.language as Language
  const lng: Language = languages.includes(current) ? current : defaultLanguage

  const formatter = new Intl.NumberFormat(numberLocale[lng], { maximumFractionDigits: 0 })
  const num = (n: number) => formatter.format(Math.round(n))
  const money = (n: number) => `${num(n)} ${t('common.currency')}`

  return { lng, t, num, money }
}
