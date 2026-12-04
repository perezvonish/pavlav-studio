import { twMerge } from 'tailwind-merge'

/** Склеивает классы, пропуская пустые; поздние Tailwind-классы перекрывают ранние */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return twMerge(parts.filter(Boolean).join(' '))
}
