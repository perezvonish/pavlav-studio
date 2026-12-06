import { config, goatIds, links, type GoatId } from '../../config'
import { useLocale } from '../../i18n/hooks'
import { cn } from '../../lib/format'
import { goatMedia } from '../../lib/media'
import { TelegramIcon } from '../icons'
import { Button, Eyebrow, SectionTitle } from '../ui'

export type Order = Record<GoatId, number>

const percent = `${Math.round(config.prepaymentShare * 100)}%`

export function Preorder({ order, onChange }: { order: Order; onChange: (id: GoatId, qty: number) => void }) {
  const { t } = useLocale()
  return (
    <section id="predzakaz" aria-labelledby="preorder-title" className="bg-cream-light">
      <div className="container-page flex flex-wrap gap-[clamp(32px,5vw,72px)] py-[clamp(48px,5.5vw,80px)]">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-[18px]">
          <Eyebrow>{t('preorder.eyebrow')}</Eyebrow>
          <SectionTitle id="preorder-title" className="text-[clamp(32px,4vw,52px)]">
            {t('preorder.title')}
          </SectionTitle>
          <ol className="mt-2 list-decimal pl-[22px] text-[17px] leading-[1.9] text-ink-muted">
            <li>{t('preorder.step1')}</li>
            <li>{t('preorder.step2')}</li>
            <li>{t('preorder.step3')}</li>
          </ol>
          <Facts />
        </div>
        <OrderForm order={order} onChange={onChange} />
      </div>
    </section>
  )
}

function Facts() {
  const { t, num } = useLocale()
  const facts = [
    { value: num(config.pricePerGoat), label: t('preorder.factPrice') },
    { value: percent, label: t('preorder.factPrepay') },
    { value: config.makingDays, label: t('preorder.factDays') },
  ]
  return (
    <dl className="mt-3 grid grid-cols-3 border-y border-line">
      {facts.map((f, i) => (
        <div
          key={i}
          className={cn(
            'flex flex-col gap-1 py-[18px]',
            i === 0 ? 'pl-0' : 'border-l border-line pl-3 max-sm:pl-2',
            i === facts.length - 1 ? 'pr-0' : 'pr-3 max-sm:pr-2',
          )}
        >
          <dt className="order-2 text-[14px] text-ink-muted max-sm:text-[12px]">{f.label}</dt>
          <dd className="order-1 text-[clamp(22px,2.2vw,30px)] leading-none font-extrabold text-cherry max-sm:text-[20px]">
            {f.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Готовый текст для менеджера: https://t.me/<менеджер>?text=… (?text= работает только для личных аккаунтов, не ботов) */
function useMessage(order: Order) {
  const { t, money } = useLocale()
  const count = goatIds.reduce((n, id) => n + order[id], 0)
  const total = count * config.pricePerGoat
  if (count === 0) return t('preorder.message.empty')
  return [
    t('preorder.message.intro'),
    ...goatIds
      .filter((id) => order[id] > 0)
      .map((id) => t('preorder.message.line', { name: t(`goats.items.${id}.name`), count: order[id] })),
    t('preorder.message.total', { count: t('preorder.count', { count }), sum: money(total) }),
    t('preorder.message.prepay', { percent, sum: money(total * config.prepaymentShare) }),
  ].join('\n')
}

function OrderForm({ order, onChange }: { order: Order; onChange: (id: GoatId, qty: number) => void }) {
  const { t, money } = useLocale()
  const count = goatIds.reduce((n, id) => n + order[id], 0)
  const total = count * config.pricePerGoat
  const message = useMessage(order)

  return (
    <form
      noValidate
      onSubmit={(e) => e.preventDefault()}
      className="flex min-w-0 flex-[1_1_460px] flex-col gap-3.5 rounded-[20px] bg-cream p-[clamp(20px,3vw,40px)]"
    >
      <fieldset className="m-0 flex flex-col gap-3.5 border-0 p-0">
        <legend className="sr-only">{t('preorder.legend')}</legend>
        {goatIds.map((id) => (
          <FormRow key={id} id={id} qty={order[id]} onChange={(n) => onChange(id, n)} />
        ))}
      </fieldset>

      <div className="flex flex-col gap-2 px-1 pt-2">
        <SummaryRow label={t('preorder.selected')} value={t('preorder.count', { count })} />
        <SummaryRow label={t('preorder.total')} value={money(total)} />
        <SummaryRow total label={t('preorder.prepay', { percent })} value={money(total * config.prepaymentShare)} />
      </div>

      {count > 0 ? (
        <Button
          block
          href={`${links.manager}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener"
          className="min-h-[60px] px-6"
        >
          <TelegramIcon size={22} />
          {t('preorder.cta')}
        </Button>
      ) : (
        <div
          role="status"
          className="flex min-h-[60px] items-center justify-center rounded-full bg-disabled px-6 text-center text-[17px] font-bold text-ink-muted"
        >
          {t('preorder.empty')}
        </div>
      )}
    </form>
  )
}

const stepBtn =
  'inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-2 text-[22px] leading-none font-bold disabled:cursor-default disabled:opacity-40 max-sm:size-10'

function FormRow({ id, qty, onChange }: { id: GoatId; qty: number; onChange: (n: number) => void }) {
  const { t, money } = useLocale()
  const nameAcc = t(`goats.items.${id}.nameAcc`)
  return (
    <div
      className={cn(
        'flex items-center gap-4 rounded-[14px] border-2 bg-cream-light px-4 py-3.5 transition-colors duration-150 max-sm:gap-2.5 max-sm:p-3',
        qty > 0 ? 'border-cherry' : 'border-transparent',
      )}
    >
      <img
        src={goatMedia[id].avatar}
        alt=""
        width={56}
        height={56}
        loading="lazy"
        className="block size-14 flex-none rounded-full object-cover object-[50%_40%] max-sm:size-11"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <b className="text-[19px] font-extrabold max-sm:text-[17px]">{t(`goats.items.${id}.name`)}</b>
        <span className="text-[14px] text-ink-muted">{money(config.pricePerGoat)}</span>
      </div>
      <div className="flex flex-none items-center gap-1.5">
        <button
          type="button"
          className={cn(stepBtn, 'border-line-strong bg-transparent text-ink')}
          disabled={qty === 0}
          aria-label={t('preorder.remove', { name: nameAcc })}
          onClick={() => onChange(qty - 1)}
        >
          −
        </button>
        <output aria-live="polite" className="min-w-7 text-center text-[20px] font-extrabold">
          {qty}
        </output>
        <button
          type="button"
          className={cn(stepBtn, 'border-cherry bg-cherry text-cream')}
          disabled={qty >= config.maxPerGoat}
          aria-label={t('preorder.add', { name: nameAcc })}
          onClick={() => onChange(qty + 1)}
        >
          +
        </button>
      </div>
    </div>
  )
}

function SummaryRow({ label, value, total }: { label: string; value: string; total?: boolean }) {
  return (
    <div
      className={cn(
        'flex items-baseline justify-between gap-3 text-[17px]',
        total && 'border-t border-line pt-2.5',
      )}
    >
      <span className={total ? 'font-bold text-cherry' : 'text-ink-muted'}>{label}</span>
      <b className={total ? 'text-[22px] font-extrabold text-cherry' : 'font-bold'}>{value}</b>
    </div>
  )
}
