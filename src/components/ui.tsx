import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/format'

/** Главная вишнёвая кнопка-пилюля (ссылка) */
export function Button({ className, block, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { block?: boolean }) {
  return (
    <a
      className={cn(
        'min-h-[52px] cursor-pointer items-center justify-center gap-3 rounded-full bg-cherry px-[30px] text-[18px] leading-none font-bold text-cream no-underline hover:bg-cherry-dark hover:text-cream',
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

export function SectionTitle({ children, id, className }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <h2 id={id} className={cn('text-[clamp(32px,4vw,56px)] leading-[1.05] font-extrabold text-cherry', className)}>
      {children}
    </h2>
  )
}

/** Фестон-кромка под шапкой */
export function Scallop() {
  return <div className="scallop" aria-hidden="true" />
}
