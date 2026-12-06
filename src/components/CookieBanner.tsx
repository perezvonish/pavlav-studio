import { useEffect, useState } from 'react'
import { useLocale } from '../i18n/hooks'
import {
  COOKIE_SETTINGS_EVENT,
  loadAnalytics,
  readConsent,
  revokeAnalytics,
  saveConsent,
  type Consent,
} from '../lib/consent'
import { pagePath } from '../routes'
import { CookieIcon } from './icons'

const action = 'flex-[1_1_0] cursor-pointer rounded-full px-5 py-3.5 text-[16px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cherry'

/**
 * Плашка cookie. При первом визите — «Хорошо» / «Отказаться»; Google Analytics грузится только после «Хорошо».
 * В готовом HTML её нет: выбор хранится в браузере, поэтому плашка появляется после загрузки скрипта.
 */
export function CookieBanner() {
  const { lng, t } = useLocale()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = readConsent()
    if (consent === 'all') loadAnalytics()
    // Показ плашки откладываем на следующий кадр — не в теле эффекта
    const id = consent ? 0 : requestAnimationFrame(() => setVisible(true))
    const reopen = () => setVisible(true)
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen)
    }
  }, [])

  if (!visible) return null

  const choose = (v: Consent) => {
    saveConsent(v)
    setVisible(false)
    if (v === 'all') loadAnalytics()
    else revokeAnalytics()
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie"
      className="fixed right-[clamp(12px,3vw,32px)] bottom-[clamp(12px,3vw,32px)] left-[clamp(12px,3vw,32px)] z-50 flex max-w-[520px] flex-col gap-3.5 rounded-3xl bg-cream p-[clamp(20px,3vw,28px)] text-ink shadow-[0_20px_60px_rgba(61,43,34,.25)]"
    >
      <div className="flex items-center gap-3 text-[20px] font-extrabold text-cherry">
        <CookieIcon size={32} strokeWidth={1.8} className="flex-none" />
        <span>{t('cookie.title')}</span>
      </div>
      <p className="text-[16px] leading-[1.6]">
        {t('cookie.text')}
        <br />
        <a className="font-bold text-cherry hover:text-cherry-dark" href={pagePath(lng, 'cookies')}>
          {t('cookie.more')}
        </a>
      </p>
      <div className="flex gap-2.5">
        <button type="button" className={`${action} border-0 bg-cherry text-cream`} onClick={() => choose('all')}>
          {t('cookie.accept')}
        </button>
        <button
          type="button"
          className={`${action} border-[1.5px] border-ink bg-transparent text-ink`}
          onClick={() => choose('necessary')}
        >
          {t('cookie.decline')}
        </button>
      </div>
    </div>
  )
}
