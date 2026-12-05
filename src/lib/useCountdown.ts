import { useEffect, useState } from 'react'

export interface Countdown {
  days: number
  hours: number
  minutes: number
  seconds: number
  done: boolean
}

function compute(target: number): Countdown {
  const left = Math.max(0, Math.floor((target - Date.now()) / 1000))
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor((left % 86400) / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
    done: left === 0,
  }
}

/**
 * Обратный отсчёт до ISO-даты, обновление раз в секунду.
 * До монтирования возвращает null: страница пререндерится при сборке, и время сборки
 * не должно попасть в HTML (иначе разойдётся с первым рендером в браузере).
 */
export function useCountdown(iso: string): Countdown | null {
  const target = Date.parse(iso)
  const [state, setState] = useState<Countdown | null>(null)

  useEffect(() => {
    const tick = () => setState(compute(target))
    const first = setTimeout(tick, 0)
    const id = setInterval(tick, 1000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [target])

  return state
}
