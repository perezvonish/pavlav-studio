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

/** Обратный отсчёт до ISO-даты, обновление раз в секунду */
export function useCountdown(iso: string): Countdown {
  const target = Date.parse(iso)
  const [state, setState] = useState(() => compute(target))

  useEffect(() => {
    if (state.done) return
    const id = setInterval(() => setState(compute(target)), 1000)
    return () => clearInterval(id)
  }, [target, state.done])

  return state
}
