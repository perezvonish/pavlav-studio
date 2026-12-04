import { config, handles, links, type Goat, type GoatId } from '../../config'
import { cn, money, plural } from '../../lib/format'
import { TelegramIcon } from '../icons'
import { tintClass } from '../../lib/tints'
import { Button, Eyebrow, SectionTitle } from '../ui'

export type Order = Record<GoatId, number>

const prepayPercent = `${Math.round(config.prepaymentShare * 100)}%`

export function Preorder({ order, onChange }: { order: Order; onChange: (id: GoatId, qty: number) => void }) {
  return (
    <section id="predzakaz" aria-labelledby="preorder-title" className="bg-cream-light">
      <div className="container-page flex flex-wrap gap-[clamp(32px,5vw,72px)] py-[clamp(48px,5.5vw,80px)]">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-[18px]">
          <Eyebrow>предзаказ</Eyebrow>
          <SectionTitle id="preorder-title">Забронируйте козочку заранее</SectionTitle>
          <p className="text-[18px] leading-[1.6]">
            Выберите козочек и количество — кнопка откроет Telegram. Там наш бот уточнит имя, город и способ доставки и
            закрепит предзаказ за вами.
          </p>
          <ol className="mt-2 list-decimal pl-[22px] text-[17px] leading-[1.9] text-ink-muted">
            <li>Выберите козочек</li>
            <li>Нажмите «Продолжить в Telegram»</li>
            <li>Ответьте боту на пару вопросов и внесите предоплату</li>
          </ol>
          <Facts />
        </div>
        <OrderForm order={order} onChange={onChange} />
      </div>
    </section>
  )
}

function Facts() {
  const facts = [
    { value: money(config.pricePerGoat).replace(' сум', ''), label: 'сум за козочку' },
    { value: prepayPercent, label: 'предоплата' },
    { value: config.makingDays, label: 'дней на изготовление' },
  ]
  return (
    <dl className="mt-3 grid grid-cols-3 border-y border-line">
      {facts.map((f, i) => (
        <div
          key={f.label}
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

function OrderForm({ order, onChange }: { order: Order; onChange: (id: GoatId, qty: number) => void }) {
  const count = config.goats.reduce((n, g) => n + order[g.id], 0)
  const total = count * config.pricePerGoat

  // Deep link: https://t.me/<bot>?start=preorder_b1_m0_s2
  // Telegram разрешает в start только A-Z a-z 0-9 _ - и до 64 символов.
  const payload = `preorder_${config.goats.map((g) => `${g.id}${order[g.id]}`).join('_')}`

  return (
    <form
      noValidate
      onSubmit={(e) => e.preventDefault()}
      className="flex min-w-0 flex-[1_1_460px] flex-col gap-3.5 rounded-[20px] bg-cream p-[clamp(20px,3vw,40px)]"
    >
      <fieldset className="m-0 flex flex-col gap-3.5 border-0 p-0">
        <legend className="sr-only">Выберите козочек и количество</legend>
        {config.goats.map((g) => (
          <FormRow key={g.id} goat={g} qty={order[g.id]} onChange={(n) => onChange(g.id, n)} />
        ))}
      </fieldset>

      <div className="flex flex-col gap-2 px-1 pt-2">
        <SummaryRow label="Выбрано" value={`${count} ${plural(count, 'козочка', 'козочки', 'козочек')}`} />
        <SummaryRow label="Сумма" value={money(total)} />
        <SummaryRow total label={`Предоплата ${prepayPercent}`} value={money(total * config.prepaymentShare)} />
      </div>

      {count > 0 ? (
        <Button block href={`${links.bot}?start=${payload}`} target="_blank" rel="noopener">
          <TelegramIcon size={22} />
          Продолжить в Telegram
        </Button>
      ) : (
        <div
          role="status"
          className="flex min-h-14 items-center justify-center rounded-full bg-disabled px-6 text-center text-[17px] font-bold text-ink-muted"
        >
          Добавьте хотя бы одну козочку
        </div>
      )}
      <p className="text-center text-[14px] leading-[1.5] text-ink-muted">
        Откроется чат с ботом @{handles.bot} — там оформим предоплату {prepayPercent}. Изготовление {config.makingDays}{' '}
        дней.
      </p>
    </form>
  )
}

const stepBtn =
  'inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-2 text-[22px] leading-none font-bold disabled:cursor-default disabled:opacity-40 max-sm:size-10'

function FormRow({ goat, qty, onChange }: { goat: Goat; qty: number; onChange: (n: number) => void }) {
  return (
    <div
      className={cn(
        'flex items-center gap-4 rounded-[14px] border-2 bg-cream-light px-4 py-3.5 transition-colors duration-150 max-sm:gap-2.5 max-sm:p-3',
        qty > 0 ? 'border-cherry' : 'border-transparent',
      )}
    >
      <span
        aria-hidden="true"
        className={cn('size-12 flex-none rounded-full border-2 border-dashed max-sm:hidden', tintClass[goat.id])}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <b className="text-[19px] font-extrabold max-sm:text-[17px]">{goat.name}</b>
        <span className="text-[14px] text-ink-muted">{money(config.pricePerGoat)}</span>
      </div>
      <div className="flex flex-none items-center gap-1.5">
        <button
          type="button"
          className={cn(stepBtn, 'border-line-strong bg-transparent text-ink')}
          disabled={qty === 0}
          aria-label={`Убрать ${goat.nameAcc}`}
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
          aria-label={`Добавить ${goat.nameAcc}`}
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
