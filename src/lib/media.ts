// Фото и видео лендинга. Исходники (JPEG/MP4) — в архиве макета; здесь WebP в двух ширинах для srcset.
import type { GoatId } from '../config'
import bCollar450 from '../assets/img/goats/chernichka-collar-450.webp'
import bCollar900 from '../assets/img/goats/chernichka-collar-900.webp'
import bAvatar from '../assets/img/goats/chernichka-avatar.webp'
import bFull1080 from '../assets/img/goats/chernichka-full-1080.webp'
import bFull540 from '../assets/img/goats/chernichka-full-540.webp'
import bHat450 from '../assets/img/goats/chernichka-hat-450.webp'
import bHat900 from '../assets/img/goats/chernichka-hat-900.webp'
import sAvatar from '../assets/img/goats/klubnichka-avatar.webp'
import sCollar450 from '../assets/img/goats/klubnichka-collar-450.webp'
import sCollar900 from '../assets/img/goats/klubnichka-collar-900.webp'
import sFull1080 from '../assets/img/goats/klubnichka-full-1080.webp'
import sFull540 from '../assets/img/goats/klubnichka-full-540.webp'
import sHat450 from '../assets/img/goats/klubnichka-hat-450.webp'
import sHat900 from '../assets/img/goats/klubnichka-hat-900.webp'
import mAvatar from '../assets/img/goats/matcha-avatar.webp'
import mCollar450 from '../assets/img/goats/matcha-collar-450.webp'
import mCollar900 from '../assets/img/goats/matcha-collar-900.webp'
import mFull1080 from '../assets/img/goats/matcha-full-1080.webp'
import mFull540 from '../assets/img/goats/matcha-full-540.webp'
import mHat450 from '../assets/img/goats/matcha-hat-450.webp'
import mHat900 from '../assets/img/goats/matcha-hat-900.webp'
import hero480 from '../assets/img/hero-fanfare-480.webp'
import hero960 from '../assets/img/hero-fanfare-960.webp'

export interface Picture {
  /** Самый крупный вариант — для src и JSON-LD */
  src: string
  srcSet: string
  width: number
  height: number
}

const pic = (small: string, sw: number, large: string, lw: number, ratio = 4 / 3): Picture => ({
  src: large,
  srcSet: `${small} ${sw}w, ${large} ${lw}w`,
  width: lw,
  height: Math.round(lw * ratio),
})

/** Фото первого экрана, 3:4 */
export const heroPicture = pic(hero480, 480, hero960, 960)

export type GoatView = 'full' | 'collar' | 'hat'
export const goatViews: GoatView[] = ['full', 'collar', 'hat']

export interface GoatMedia {
  photos: Record<GoatView, Picture>
  /** Колпачок крупным планом, 120px — аватарка в форме предзаказа */
  avatar: string
}

export const goatMedia: Record<GoatId, GoatMedia> = {
  b: {
    photos: {
      full: pic(bFull540, 540, bFull1080, 1080),
      collar: pic(bCollar450, 450, bCollar900, 900),
      hat: pic(bHat450, 450, bHat900, 900),
    },
    avatar: bAvatar,
  },
  m: {
    photos: {
      full: pic(mFull540, 540, mFull1080, 1080),
      collar: pic(mCollar450, 450, mCollar900, 900),
      hat: pic(mHat450, 450, mHat900, 900),
    },
    avatar: mAvatar,
  },
  s: {
    photos: {
      full: pic(sFull540, 540, sFull1080, 1080),
      collar: pic(sCollar450, 450, sCollar900, 900),
      hat: pic(sHat450, 450, sHat900, 900),
    },
    avatar: sAvatar,
  },
}

/** Цвет имени козочки в тексте (классы Tailwind из @theme) */
export const goatTextColor: Record<GoatId, string> = {
  b: 'text-blueberry',
  m: 'text-matcha',
  s: 'text-strawberry',
}
