import { languagePath, languages, saveLanguage } from '../i18n'
import { useLocale } from '../i18n/hooks'
import { cn } from '../lib/format'

const labels = { ru: 'RU', uz: 'UZ', en: 'EN' } as const
const names = { ru: 'Русский', uz: 'Özbekça', en: 'English' } as const

/**
 * Переключатель языка: RU / UZ / EN. Это обычные ссылки на /, /uz/, /en/ —
 * поисковики видят все версии; выбор запоминается и главная потом открывается на нём.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lng, t } = useLocale()

  return (
    <nav
      aria-label={t('common.language')}
      className={cn('inline-flex items-center rounded-full border-2 border-line-strong p-0.5', className)}
    >
      {languages.map((l) => (
        <a
          key={l}
          href={languagePath[l]}
          hrefLang={l}
          lang={l}
          title={names[l]}
          aria-label={names[l]}
          aria-current={l === lng ? 'true' : undefined}
          onClick={() => saveLanguage(l)}
          className={cn(
            'inline-flex h-9 items-center rounded-full px-2.5 text-[13px] leading-none font-bold tracking-[.06em] no-underline transition-colors max-sm:h-8 max-sm:px-2 max-sm:text-[12px]',
            l === lng ? 'bg-cherry text-cream hover:text-cream' : 'text-cherry hover:bg-cherry/10',
          )}
        >
          {labels[l]}
        </a>
      ))}
    </nav>
  )
}
