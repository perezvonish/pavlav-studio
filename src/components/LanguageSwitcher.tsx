import { languages, setLanguage } from '../i18n'
import { useLocale } from '../i18n/hooks'
import { cn } from '../lib/format'

const labels = { ru: 'RU', uz: 'UZ', en: 'EN' } as const
const names = { ru: 'Русский', uz: 'Özbekça', en: 'English' } as const

/** Переключатель языка: RU / UZ / EN; выбор запоминается в localStorage */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lng, t } = useLocale()

  return (
    <div
      role="group"
      aria-label={t('common.language')}
      className={cn('inline-flex items-center rounded-full border-2 border-line-strong p-0.5', className)}
    >
      {languages.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          title={names[l]}
          aria-label={names[l]}
          aria-pressed={l === lng}
          onClick={() => setLanguage(l)}
          className={cn(
            'h-9 cursor-pointer rounded-full px-2.5 text-[13px] leading-none font-bold tracking-[.06em] transition-colors max-sm:h-8 max-sm:px-2 max-sm:text-[12px]',
            l === lng ? 'bg-cherry text-cream' : 'text-cherry hover:bg-cherry/10',
          )}
        >
          {labels[l]}
        </button>
      ))}
    </div>
  )
}
