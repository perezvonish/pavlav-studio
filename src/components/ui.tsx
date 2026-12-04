import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/format'
import { tintClass, type Tint } from '../lib/tints'

/** Главная вишнёвая кнопка-пилюля (ссылка) */
export function Button({ className, block, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { block?: boolean }) {
  return (
    <a
      className={cn(
        'min-h-[52px] cursor-pointer items-center justify-center gap-3 rounded-full bg-cherry px-[30px] text-[18px] leading-none font-bold text-cream no-underline hover:bg-cherry-dark',
        block ? 'flex w-full' : 'inline-flex',
        className,
      )}
      {...rest}
    />
  )
}

export function Eyebrow({ children, ink, className }: { children: ReactNode; ink?: boolean; className?: string }) {
  return (
    <span className={cn('text-[13px] font-bold tracking-[.16em] uppercase', ink ? 'text-ink' : 'text-cherry', className)}>
      {children}
    </span>
  )
}

export function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="text-[clamp(32px,4vw,56px)] leading-[1.05] font-extrabold text-cherry">
      {children}
    </h2>
  )
}

/** Фото 4:5; без src — пунктирная заглушка с подписью */
export function Photo({
  src,
  alt,
  placeholder,
  tint,
  eager,
}: {
  src?: string
  alt: string
  /** Подпись заглушки, по умолчанию alt */
  placeholder?: string
  tint: Tint
  eager?: boolean
}) {
  if (src) {
    return (
      <img
        className="aspect-[4/5] w-full rounded-lg object-cover"
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
      />
    )
  }
  return (
    <div
      className={cn(
        'flex aspect-[4/5] items-center justify-center rounded-lg border-2 border-dashed p-3 text-center text-[15px] font-semibold text-ink-muted',
        tintClass[tint],
      )}
    >
      {placeholder ?? alt}
    </div>
  )
}
