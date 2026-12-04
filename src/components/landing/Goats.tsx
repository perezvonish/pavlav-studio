import { config, type Goat, type GoatId } from '../../config'
import { money } from '../../lib/format'
import { ClockIcon } from '../icons'
import { Button, Eyebrow, Photo, SectionTitle } from '../ui'

export function Goats({ onWant }: { onWant: (id: GoatId) => void }) {
  return (
    <section
      id="kozochki"
      aria-labelledby="goats-title"
      className="container-page flex flex-col gap-10 py-[clamp(48px,5.5vw,80px)]"
    >
      <div className="flex flex-col gap-2.5">
        <Eyebrow>первая коллекция</Eyebrow>
        <SectionTitle id="goats-title">Знакомьтесь</SectionTitle>
      </div>
      {/* 3 → 2 → 1 колонка */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-8">
        {config.goats.map((g) => (
          <GoatCard key={g.id} goat={g} onWant={onWant} />
        ))}
      </div>
    </section>
  )
}

function GoatCard({ goat, onWant }: { goat: Goat; onWant: (id: GoatId) => void }) {
  return (
    <article className="flex flex-col gap-3">
      <Photo src={goat.photo} tint={goat.id} alt={goat.name} placeholder={`фото: ${goat.name}`} />
      <h3 className="mt-1.5 text-[32px] font-extrabold">{goat.name}</h3>
      <p className="text-[17px] leading-[1.6] text-ink-muted">{goat.description}</p>
      <div className="mt-1 flex flex-col gap-3.5 border-t border-line pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <b className="text-[24px] font-extrabold">{money(config.pricePerGoat)}</b>
          <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-muted">
            <ClockIcon size={16} className="flex-none self-center" />
            готова за {config.makingDays} дней
          </span>
        </div>
        {/* Добавляет козочку в заказ (если её ещё нет) и скроллит к форме */}
        <Button block href="#predzakaz" className="text-[17px] leading-none" onClick={() => onWant(goat.id)}>
          Забронировать
        </Button>
      </div>
    </article>
  )
}
