import { useLocale } from '../../i18n/hooks'
import { Button, Eyebrow, Photo } from '../ui'

export function Hero() {
  const { t } = useLocale()
  return (
    <section className="container-page flex flex-wrap items-center gap-[clamp(32px,5vw,72px)] py-[clamp(32px,4.5vw,64px)]">
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
        <Eyebrow>{t('hero.eyebrow')}</Eyebrow>
        <h1 className="text-[clamp(40px,6vw,80px)] leading-[.98] font-extrabold tracking-[-.01em] text-cherry">
          {t('hero.title')}
        </h1>
        <p className="max-w-[540px] text-[clamp(17px,1.6vw,20px)] leading-[1.6]">{t('hero.lead')}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button href="#predzakaz" className="min-h-14 px-[34px] max-sm:flex-[1_1_100%]">
            {t('hero.cta')}
          </Button>
          <a className="text-[17px] font-bold text-ink underline hover:text-cherry-dark" href="#kozochki">
            {t('hero.link')}
          </a>
        </div>
      </div>

      {/* ≤900: фото уходит над текстом */}
      <div className="flex min-w-0 flex-[1_1_360px] justify-center max-md:-order-1">
        <div className="relative w-full max-w-[460px]">
          {/* TODO: src — общее фото трёх козочек 4:5 */}
          <Photo tint="hero" alt={t('hero.photoAlt')} placeholder={t('hero.photoPlaceholder')} eager />
          <Stamp top={t('hero.stampTop')} bottom={t('hero.stampBottom')} />
        </div>
      </div>
    </section>
  )
}

const stampSmall = 'text-[10px] font-bold tracking-[.16em] uppercase max-sm:text-[8px]'

/** Штамп «Символ 2027 года»; на телефоне — в правый верхний угол фото */
function Stamp({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-8 -left-6 flex size-[120px] -rotate-10 flex-col items-center justify-center rounded-full border-2 border-cherry bg-cream text-center leading-[1.05] text-cherry max-sm:top-3 max-sm:right-3 max-sm:bottom-auto max-sm:left-auto max-sm:size-[92px]"
    >
      {top && <span className={stampSmall}>{top}</span>}
      <span className="text-[34px] font-extrabold max-sm:text-[26px]">2027</span>
      {bottom && <span className={stampSmall}>{bottom}</span>}
    </div>
  )
}
