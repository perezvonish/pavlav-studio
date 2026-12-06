import { Trans } from 'react-i18next'
import { useLocale } from '../../i18n/hooks'
import { goatTextColor, heroPicture } from '../../lib/media'
import { Button } from '../ui'

const name = (id: keyof typeof goatTextColor) => <span className={`font-bold ${goatTextColor[id]}`} />

export function Hero() {
  const { t } = useLocale()
  return (
    <section className="container-page flex flex-wrap items-center gap-[clamp(32px,5vw,72px)] py-[clamp(32px,4.5vw,64px)]">
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
        <span className="inline-flex items-center gap-2.5 self-start rounded-full border-2 border-cherry px-4 py-2 text-[13px] font-bold tracking-[.14em] text-cherry uppercase">
          <span aria-hidden="true" className="size-2 flex-none rounded-full bg-rose" />
          {t('hero.badge')}
        </span>
        <h1 className="flex flex-col gap-2.5 text-cherry">
          {/* FANFARE — всегда одной строкой */}
          <span className="text-[clamp(60px,9vw,128px)] leading-[.88] font-extrabold tracking-[-.02em] whitespace-nowrap">
            FANFARE
          </span>
          <span className="text-[clamp(20px,2.2vw,28px)] leading-[1.2] font-bold text-ink">{t('hero.subtitle')}</span>
        </h1>
        <p className="max-w-[540px] text-[clamp(17px,1.6vw,20px)] leading-[1.6]">
          <Trans i18nKey="hero.lead" components={{ b: name('b'), m: name('m'), s: name('s'), br: <br /> }} />
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button href="#predzakaz" className="min-h-14 px-[34px] max-sm:flex-[1_1_100%]">
            {t('hero.cta')}
          </Button>
        </div>
      </div>

      {/* ≤900: фото уходит над текстом */}
      <div className="flex min-w-0 flex-[1_1_360px] justify-center max-md:-order-1">
        <div className="relative w-full max-w-[460px]">
          <img
            className="block aspect-[4/5] w-full rounded-lg object-cover object-[50%_60%] shadow-[0_20px_50px_rgba(61,43,34,.22)]"
            src={heroPicture.src}
            srcSet={heroPicture.srcSet}
            sizes="(max-width: 520px) calc(100vw - 32px), 460px"
            width={heroPicture.width}
            height={heroPicture.height}
            alt={t('hero.photoAlt')}
            fetchPriority="high"
          />
          <Stamp top={t('hero.stampTop')} bottom={t('hero.stampBottom')} />
        </div>
      </div>
    </section>
  )
}

const stampSmall = 'text-[10px] font-bold tracking-[.16em] uppercase max-sm:text-[8px]'

/** Печать «символ 2027 года»; на телефоне — в правый верхний угол фото */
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
