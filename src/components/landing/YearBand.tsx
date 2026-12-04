import mustard from '../../assets/img/textures/mustard.jpg'
import { config } from '../../config'
import { plural } from '../../lib/format'
import { useCountdown } from '../../lib/useCountdown'
import { Eyebrow } from '../ui'

/** Блок 2027 на горчичной фактуре + таймер до Нового года */
export function YearBand() {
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
          <Eyebrow ink>год Огненной Козы</Eyebrow>
          <h2 id="band-title" className="text-[clamp(26px,3vw,40px)] leading-[1.12] font-extrabold">
            Встречайте год Козы со своей козочкой
          </h2>
          <p className="text-[18px] leading-[1.6]">Восточный Новый год наступает 6 февраля — козочка успеет и к нему.</p>
          <Timer />
        </div>
      </div>
    </section>
  )
}

const pad = (n: number) => String(n).padStart(2, '0')

function Timer() {
  const { days, hours, minutes, seconds, done } = useCountdown(config.newYearAt)

  if (done) {
    return <p className="mt-2 text-[24px] font-extrabold text-cherry">С Новым годом Козы!</p>
  }

  const cells = [
    { value: String(days), label: plural(days, 'день', 'дня', 'дней') },
    { value: pad(hours), label: plural(hours, 'час', 'часа', 'часов') },
    { value: pad(minutes), label: plural(minutes, 'минута', 'минуты', 'минут') },
    { value: pad(seconds), label: plural(seconds, 'секунда', 'секунды', 'секунд') },
  ]

  return (
    <div role="timer" aria-label="До Нового года" className="mt-2 flex flex-col gap-2.5">
      <Eyebrow ink>до Нового года</Eyebrow>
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
