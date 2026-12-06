import { useEffect, useRef } from 'react'
import bgYellow from '../../assets/img/bg-yellow.jpg'
import logoCream from '../../assets/img/logo-cream.png'
import storyPoster from '../../assets/video/story-poster.webp'
import storyVideo from '../../assets/video/story.mp4'
import { config, handles, links } from '../../config'
import { useLocale } from '../../i18n/hooks'
import { useCountdown } from '../../lib/useCountdown'
import { DotsIcon, HeartIcon, TelegramIcon } from '../icons'
import { Eyebrow } from '../ui'

/** Обратный отсчёт до 2027 года на жёлтой фактуре + карточка «сторис» с видео */
export function Countdown() {
  const { t } = useLocale()
  return (
    <section aria-labelledby="countdown-title" className="relative overflow-hidden">
      <img src={bgYellow} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover" loading="lazy" />
      <div className="container-page relative flex flex-wrap items-center gap-[clamp(16px,4vw,64px)] py-[clamp(32px,4.5vw,56px)]">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[clamp(16px,2vw,24px)]">
          <Eyebrow ink>{t('countdown.eyebrow')}</Eyebrow>
          <h2
            id="countdown-title"
            className="text-[clamp(30px,5.6vw,80px)] leading-[.95] font-extrabold tracking-[-.01em] whitespace-nowrap text-cherry"
          >
            {t('countdown.title')}
          </h2>
          <Timer />
        </div>
        <Story />
      </div>
    </section>
  )
}

const pad = (n: number) => String(n).padStart(2, '0')

function Timer() {
  const { t } = useLocale()
  const left = useCountdown(config.newYearAt)

  if (left?.done) {
    return <p className="mt-2 text-[24px] font-extrabold text-cherry">{t('countdown.done')}</p>
  }

  // В готовом HTML (до запуска скрипта) — прочерки вместо цифр
  const { days = 0, hours = 0, minutes = 0, seconds = 0 } = left ?? {}
  const show = (s: string) => (left ? s : '–')
  const cells = [
    { value: show(String(days)), label: t('timer.days', { count: days }) },
    { value: show(pad(hours)), label: t('timer.hours', { count: hours }) },
    { value: show(pad(minutes)), label: t('timer.minutes', { count: minutes }) },
    { value: show(pad(seconds)), label: t('timer.seconds', { count: seconds }) },
  ]

  return (
    <div
      role="timer"
      aria-label={t('countdown.title')}
      className="grid max-w-[680px] grid-cols-4 gap-[clamp(8px,1.2vw,16px)] max-sm:gap-1.5"
    >
      {cells.map((c, i) => (
        <div
          key={i}
          className="flex min-w-0 flex-col items-center gap-1.5 rounded-[20px] bg-cream px-2 py-[clamp(14px,2vw,24px)] max-sm:px-1 max-sm:py-2.5"
        >
          <span className="text-[clamp(40px,6.5vw,96px)] leading-[.9] font-extrabold text-cherry tabular-nums max-sm:text-[clamp(44px,14vw,60px)] max-sm:tracking-[-.02em]">
            {c.value}
          </span>
          <span className="text-[clamp(12px,1.2vw,16px)] font-semibold text-ink-muted max-sm:text-[12px]">{c.label}</span>
        </div>
      ))}
    </div>
  )
}

/**
 * Карточка в стиле Instagram Stories: зацикленное видео без звука, ведёт в Instagram.
 * Видео подгружается, только когда карточка близко к экрану; при «уменьшить движение» остаётся постер.
 */
function Story() {
  const { t } = useLocale()
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = video.current
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        v.muted = true // свойство, а не атрибут: иначе iOS не запустит автовоспроизведение
        v.src = storyVideo
        void v.play().catch(() => {})
      },
      { rootMargin: '300px' },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <a
      href={links.instagram}
      target="_blank"
      rel="noopener"
      aria-label={t('countdown.storyLabel')}
      className="relative block aspect-[9/16] w-[300px] flex-none overflow-hidden rounded-[22px] border-[6px] border-cream text-white no-underline shadow-[0_16px_40px_rgba(61,43,34,.28)] hover:text-white max-md:mx-auto max-md:mt-2 max-sm:w-[min(300px,100%)]"
    >
      <video
        ref={video}
        poster={storyPoster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 block size-full object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.42)_0%,rgba(0,0,0,0)_20%,rgba(0,0,0,0)_74%,rgba(0,0,0,.5)_100%)]"
      />
      <span aria-hidden="true" className="absolute inset-x-2.5 top-2.5 block h-0.5 overflow-hidden rounded-xs bg-white/40">
        <span className="animate-story-bar block h-full w-[54%] bg-white" />
      </span>
      <span aria-hidden="true" className="absolute inset-x-2.5 top-[22px] flex items-center gap-2">
        <span className="block size-[34px] flex-none rounded-full bg-[linear-gradient(45deg,#feda75_0%,#fa7e1e_25%,#d62976_50%,#962fbf_75%,#4f5bd5_100%)] p-0.5">
          <span className="flex size-full items-center justify-center rounded-full border-2 border-white bg-cherry">
            <img src={logoCream} alt="" className="h-auto w-[18px]" loading="lazy" />
          </span>
        </span>
        <span className="text-[14px] font-bold">{handles.instagram}</span>
        <span className="text-[13px] opacity-75">{t('countdown.storyTime')}</span>
        <DotsIcon className="ml-auto" />
      </span>
      <span aria-hidden="true" className="absolute inset-x-2.5 bottom-3 flex items-center gap-3">
        <span className="flex h-10 flex-1 items-center rounded-full border-[1.5px] border-white/75 px-3.5 text-[13px] font-semibold">
          {t('countdown.storyMessage')}
        </span>
        <HeartIcon size={24} />
        <TelegramIcon size={24} />
      </span>
    </a>
  )
}
