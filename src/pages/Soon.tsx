import bgGradient from '../assets/img/bg-gradient.jpg'
import logo from '../assets/img/logo-red.png'
import { InstagramIcon, TelegramIcon } from '../components/icons'
import { LanguageMenu } from '../components/LanguageMenu'
import { links } from '../config'
import { useLocale } from '../i18n/hooks'

const social =
  'flex size-[52px] items-center justify-center rounded-full border-2 border-cherry text-cherry hover:bg-cherry hover:text-cream'

/** Заглушка «Скоро открытие» — показывается вместо лендинга до запуска (config.comingSoon) */
export function Soon() {
  const { t } = useLocale()

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden p-[clamp(16px,4vw,48px)]">
      <img src={bgGradient} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover" />
      <main className="relative flex w-full max-w-[620px] flex-col items-center gap-[22px] rounded-[28px] bg-cream px-[clamp(20px,5vw,56px)] py-[clamp(32px,6vw,64px)] text-center shadow-[0_20px_60px_rgba(61,43,34,.25)]">
        <img
          className="h-auto w-[clamp(140px,30vw,200px)]"
          src={logo}
          alt={t('common.logoAlt')}
          width={200}
          height={143}
        />
        <span className="text-[13px] font-bold tracking-[.18em] text-cherry uppercase">{t('soon.eyebrow')}</span>
        <h1 className="text-[clamp(30px,5vw,46px)] leading-[1.08] font-extrabold text-cherry">{t('soon.title')}</h1>
        <div className="mt-1">
          <LanguageMenu align="center" />
        </div>
        <div className="mt-1.5 flex justify-center gap-3">
          <a className={social} href={links.instagram} target="_blank" rel="noopener" aria-label="Instagram">
            <InstagramIcon size={22} />
          </a>
          <a className={social} href={links.manager} target="_blank" rel="noopener" aria-label="Telegram">
            <TelegramIcon size={22} />
          </a>
        </div>
      </main>
    </div>
  )
}
