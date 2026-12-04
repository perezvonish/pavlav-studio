export type Tint = 'hero' | 'b' | 'm' | 's'

/** Заливка+обводка под фото и кружки-аватары (полные имена классов — для Tailwind) */
export const tintClass: Record<Tint, string> = {
  hero: 'bg-tint-hero border-tint-hero-line',
  b: 'bg-tint-blueberry border-tint-blueberry-line',
  m: 'bg-tint-matcha border-tint-matcha-line',
  s: 'bg-tint-strawberry border-tint-strawberry-line',
}
