import { useState } from 'react'
import { config, goatIds, type GoatId } from '../../config'
import { useLocale } from '../../i18n/hooks'
import { cn } from '../../lib/format'
import { goatMedia, goatViews, type GoatView } from '../../lib/media'
import { Button, Eyebrow, SectionTitle } from '../ui'

export function Goats({ onWant }: { onWant: (id: GoatId) => void }) {
  const { t } = useLocale()
  return (
    <section
      id="kozochki"
      aria-labelledby="goats-title"
      className="container-page flex flex-col gap-10 py-[clamp(48px,5.5vw,80px)]"
    >
      <div className="flex flex-col gap-2.5">
        <Eyebrow>{t('goats.eyebrow')}</Eyebrow>
        <SectionTitle id="goats-title">{t('goats.title')}</SectionTitle>
      </div>
      {/* 3 → 2 → 1 колонка */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-8">
        {goatIds.map((id) => (
          <GoatCard key={id} id={id} onWant={onWant} />
        ))}
      </div>
    </section>
  )
}

const viewKey = { full: 'goats.viewFull', collar: 'goats.viewCollar', hat: 'goats.viewHat' } as const

function GoatCard({ id, onWant }: { id: GoatId; onWant: (id: GoatId) => void }) {
  const { t, money } = useLocale()
  const [index, setIndex] = useState(0)
  const name = t(`goats.items.${id}.name`)
  const view: GoatView = goatViews[index]
  const photo = goatMedia[id].photos[view]

  return (
    <article className="flex flex-col gap-3">
      {/* Галерея: клик по фото — следующий кадр, точки — выбор кадра */}
      <button
        type="button"
        className="block w-full cursor-pointer border-0 bg-transparent p-0"
        aria-label={t('goats.nextPhoto', { name })}
        onClick={() => setIndex((i) => (i + 1) % goatViews.length)}
      >
        <img
          key={view}
          className="block aspect-[4/5] w-full rounded-lg object-cover"
          src={photo.src}
          srcSet={photo.srcSet}
          sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 940px) 50vw, 440px"
          width={photo.width}
          height={photo.height}
          alt={`${name} — ${t(viewKey[view])}`}
          loading="lazy"
        />
      </button>
      <div className="flex justify-center gap-1">
        {goatViews.map((v, k) => (
          <button
            key={v}
            type="button"
            aria-label={`${name}: ${t(viewKey[v])}`}
            aria-pressed={k === index}
            onClick={() => setIndex(k)}
            className="flex size-7 cursor-pointer items-center justify-center border-0 bg-transparent p-0"
          >
            <span
              className={cn(
                'block h-2 rounded-full transition-[width,background-color] duration-200',
                k === index ? 'w-6 bg-cherry' : 'w-2 bg-line-strong',
              )}
            />
          </button>
        ))}
      </div>
      <h3 className="mt-1.5 text-[32px] font-extrabold">{name}</h3>
      <div className="mt-1 flex flex-col gap-3.5 border-t border-line pt-4">
        <b className="text-[24px] font-extrabold">{money(config.pricePerGoat)}</b>
        {/* Ставит козочку в форму (если её там ещё нет) и прокручивает к ней */}
        <Button block href="#predzakaz" className="text-[17px] leading-none" onClick={() => onWant(id)}>
          {t('goats.reserve')}
        </Button>
      </div>
    </article>
  )
}
