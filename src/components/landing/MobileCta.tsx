import { useLocale } from '../../i18n/hooks'
import { Button } from '../ui'

/** Липкая кнопка внизу экрана — только на телефоне (≤640) */
export function MobileCta() {
  const { t } = useLocale()
  return (
    <div className="sticky bottom-0 z-5 hidden bg-[linear-gradient(rgba(243,227,206,0),var(--color-cream)_45%)] px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] max-sm:flex">
      <Button href="#predzakaz" className="flex-1 text-[17px] leading-none shadow-[0_6px_18px_rgba(61,43,34,.2)]">
        {t('mobileCta')}
      </Button>
    </div>
  )
}
