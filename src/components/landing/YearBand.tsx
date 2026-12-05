import mustard from '../../assets/img/textures/mustard.jpg'
import { config } from '../../config'
import { useLocale } from '../../i18n/hooks'
import { useCountdown } from '../../lib/useCountdown'
import { Eyebrow } from '../ui'

/** Блок 2027 на горчичной фактуре + таймер до Нового года */
export function YearBand() {
  const { t } = useLocale()
  return (
    <section
      aria-labelledby="band-title"
      className="relative overflow-hidden bg-mustard bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${mustard})` }}
    >
      <div className="container-page relative flex flex-wrap items-center gap-[clamp(16px,4vw,64px)] py-[clamp(32px,4.5vw,56px)]">
        <span
          aria-hidden="true"
          className="flex-none text-[clamp(88px,12vw,168px)] leading-[.9] font-extrabold tracking-[-.02em] text-cherry"
        >
          2027
        </span>
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3">
          <Eyebrow ink>{t('band.eyebrow')}</Eyebrow>
          <h2 id="band-title" className="text-[clamp(26px,3vw,40px)] leading-[1.12] font-extrabold">
            {t('band.title')}
          </h2>
          <p className="text-[18px] leading-[1.6]">{t('band.note')}</p>
          <Timer />
        </div>
      </div>
    </section>
  )
}

const pad = (n: number) => String(n).padStart(2, '0')

function Timer() {
  const { t } = useLocale()
  const left = useCountdown(config.newYearAt)

  if (left?.done) {
    return <p className="mt-2 text-[24px] font-extrabold text-cherry">{t('timer.done')}</p>
  }

  // В готовом HTML (до запуска скрипта) — прочерки вместо цифр
  const { days = 0, hours = 0, minutes = 0, seconds = 0 } = left ?? {}
  const show = (s: string) => (left ? s : '–')
  const cells = [
    { value: show(String(days)), label: t('timer.days', { count: days }) },
    { value: show(pad(hours)), label: t('timer.hours', { count: hours }) },
    { value: show(pad(minutes)), label: t('timer.minutes', { count: minutes }) },
    { value: show(pad(seconds)), label: t('timer.seconds', { count: seconds }) },
  ]

  return (
    <div role="timer" aria-label={t('timer.label')} className="mt-2 flex flex-col gap-2.5">
      <Eyebrow ink>{t('timer.label')}</Eyebrow>
      <div className="grid grid-cols-[repeat(4,minmax(0,96px))] gap-2.5 max-sm:grid-cols-4 max-sm:gap-1.5">
        {cells.map((c, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-0.5 rounded-[14px] bg-cream px-3.5 py-3 max-sm:px-1 max-sm:py-2.5"
          >
            <span className="text-[clamp(28px,3vw,40px)] leading-none font-extrabold text-cherry tabular-nums">
              {c.value}
            </span>
            <span className="text-[13px] font-semibold text-ink-muted max-sm:text-[11px]">{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
