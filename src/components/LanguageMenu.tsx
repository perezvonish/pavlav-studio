import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { languages, nativeLanguageName, saveLanguage, type Language } from '../i18n'
import { useLocale } from '../i18n/hooks'
import { cn } from '../lib/format'
import { usePage } from '../lib/page'
import { pagePath } from '../routes'
import { CheckIcon, ChevronDownIcon } from './icons'

const code = { ru: 'RU', uz: 'UZ', en: 'EN' } as const

function Circle({ lng, active }: { lng: Language; active?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex size-[34px] flex-none items-center justify-center rounded-full border-2 text-[12px] leading-none font-bold tracking-[.06em] max-sm:size-8 max-sm:text-[11px]',
        active ? 'border-cherry bg-cherry text-cream' : 'border-line-strong text-cherry',
      )}
    >
      {code[lng]}
    </span>
  )
}

/**
 * Выпадашка языка. Пункты — обычные ссылки на ту же страницу в другом языке (/, /uz/, /en/…):
 * поисковики видят все версии, выбор запоминается (pavlav-lang), и главная потом открывается на нём.
 * Закрывается по Esc, клику вне и после выбора; по пунктам можно ходить стрелками.
 *
 * align="right" — в шапке (на телефоне меню прижато к правому краю шапки, а не кнопки);
 * align="center" — под кнопкой по центру (заглушка).
 */
export function LanguageMenu({ align = 'right' }: { align?: 'right' | 'center' }) {
  const { lng, t } = useLocale()
  const page = usePage()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLUListElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const items = () => Array.from(menu.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])

  // Стрелка вниз на кнопке открывает меню и ставит фокус на первый пункт
  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowDown') return
    e.preventDefault()
    setOpen(true)
    requestAnimationFrame(() => items()[0]?.focus())
  }

  const onMenuKey = (e: KeyboardEvent) => {
    const list = items()
    const i = list.indexOf(document.activeElement as HTMLAnchorElement)
    const go = (n: number) => {
      e.preventDefault()
      list[(n + list.length) % list.length]?.focus()
    }
    if (e.key === 'ArrowDown') go(i + 1)
    else if (e.key === 'ArrowUp') go(i - 1)
    else if (e.key === 'Home') go(0)
    else if (e.key === 'End') go(list.length - 1)
    else if (e.key === 'Tab') setOpen(false)
  }

  return (
    <div ref={root} className={cn('relative flex-none', align === 'right' && 'max-sm:static')}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t('common.languageLabel', { name: nativeLanguageName[lng] })}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onTriggerKey}
        className={cn(
          'inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border-2 border-line-strong bg-transparent py-0 pr-3.5 pl-[5px] text-[15px] leading-none font-bold text-cherry transition-colors duration-200 hover:bg-cherry/8 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cherry max-sm:h-[42px] max-sm:gap-1.5 max-sm:pr-2.5 max-sm:pl-1',
          open && 'bg-cherry/8',
        )}
      >
        <Circle lng={lng} active />
        <span className="max-sm:hidden">{nativeLanguageName[lng]}</span>
        <ChevronDownIcon size={16} className={cn('transition-transform duration-200', open && 'rotate-180')} />
      </button>

      {/* Список есть в HTML и закрытым — ссылки на другие языки видны поисковикам */}
      <ul
        ref={menu}
        id={menuId}
        hidden={!open}
        onKeyDown={onMenuKey}
        className={cn(
          'absolute top-[calc(100%+8px)] z-20 m-0 w-60 list-none rounded-[18px] bg-cream-light p-1.5 text-left shadow-[0_18px_48px_rgba(61,43,34,.22),0_0_0_1px_rgba(211,183,150,.7)]',
          align === 'right'
            ? 'right-0 max-sm:top-[70px] max-sm:right-[var(--spacing-gutter)]'
            : 'left-1/2 -translate-x-1/2',
        )}
      >
        {languages.map((l) => {
          const current = l === lng
          return (
            <li key={l}>
              <a
                href={pagePath(l, page)}
                hrefLang={l}
                lang={l}
                aria-current={current ? 'true' : undefined}
                onClick={() => {
                  saveLanguage(l)
                  setOpen(false)
                }}
                className="flex min-h-[52px] items-center gap-3 rounded-xl py-2 pr-3 pl-2 text-ink no-underline transition-colors duration-200 hover:bg-cherry/8 hover:text-ink focus:outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cherry"
              >
                <Circle lng={l} active={current} />
                <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                  <span className="text-[16px] leading-[1.15] font-bold">{nativeLanguageName[l]}</span>
                  {!current && (
                    <span lang={lng} className="text-[13px] leading-[1.15] text-ink-muted">
                      {t(`common.languageHint.${l}`)}
                    </span>
                  )}
                </span>
                {current && <CheckIcon size={20} className="flex-none text-cherry" />}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
