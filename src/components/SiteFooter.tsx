import type { ReactNode } from 'react'
import logoCream from '../assets/img/logo-cream.png'
import { config, handles, links } from '../config'
import { useLocale } from '../i18n/hooks'
import { openCookieSettings } from '../lib/consent'
import { pagePath } from '../routes'
import { InstagramIcon, PhoneIcon, PinIcon, TelegramIcon } from './icons'

const col = 'flex min-w-0 flex-col gap-3'
const heading = 'text-[13px] font-bold tracking-[.16em] text-mustard uppercase'
const link = 'self-start font-semibold text-cream no-underline hover:text-cream hover:underline'
const year = __BUILD_YEAR__ // год сборки: одинаков в готовом HTML и в браузере

function Contact({ icon, children, ...rest }: { icon: ReactNode; children: ReactNode; href?: string; label?: string }) {
  const body = (
    <>
      {icon}
      <span>{children}</span>
    </>
  )
  if (!rest.href) return <span className="inline-flex items-center gap-2.5 font-semibold">{body}</span>
  const external = rest.href.startsWith('http')
  return (
    <a
      className={`${link} inline-flex items-center gap-2.5`}
      href={rest.href}
      aria-label={rest.label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
    >
      {body}
    </a>
  )
}

/** Футер: лендинг и юридические страницы */
export function SiteFooter() {
  const { lng, t } = useLocale()
  const home = pagePath(lng, 'home')
  const icon = 'flex-none'

  return (
    <footer className="bg-cherry text-cream">
      <div className="container-page flex flex-col gap-9 pt-[clamp(40px,4.5vw,56px)] pb-7">
        <div className="flex flex-wrap gap-x-16 gap-y-12">
          <div className="flex min-w-0 flex-[2_1_280px] flex-col gap-[18px]">
            <img
              className="h-[72px] w-auto self-start"
              src={logoCream}
              alt={t('common.logoAlt')}
              width={101}
              height={72}
              loading="lazy"
            />
            <p className="max-w-[320px] text-[16px] leading-[1.6]">{t('footer.about')}</p>
          </div>

          <nav aria-label={t('footer.navLabel')} className={`${col} flex-[1_1_160px]`}>
            <span className={heading}>{t('footer.navHeading')}</span>
            <a className={link} href={`${home}#kozochki`}>
              {t('footer.navGoats')}
            </a>
            <a className={link} href={`${home}#predzakaz`}>
              {t('footer.navPreorder')}
            </a>
            <a className={link} href={links.manager} target="_blank" rel="noopener">
              {t('footer.navWrite')}
            </a>
          </nav>

          <div className={`${col} flex-[1_1_200px]`}>
            <span className={heading}>{t('footer.contactsHeading')}</span>
            <Contact
              href={links.channel}
              label={t('footer.channelLabel', { channel: handles.channel })}
              icon={<TelegramIcon className={icon} />}
            >
              @{handles.channel} <span className="font-normal opacity-80">· {t('footer.channelHint')}</span>
            </Contact>
            <Contact href={links.instagram} label={`Instagram @${handles.instagram}`} icon={<InstagramIcon className={icon} />}>
              @{handles.instagram}
            </Contact>
            <Contact
              href={links.phone}
              label={t('footer.call', { phone: config.phone })}
              icon={<PhoneIcon className={icon} />}
            >
              {config.phone}
            </Contact>
            <Contact icon={<PinIcon className={icon} />}>{t('footer.city')}</Contact>
          </div>

          <div className={`${col} flex-[1_1_220px]`}>
            <span className={heading}>{t('footer.docsHeading')}</span>
            <a className={link} href={pagePath(lng, 'terms')}>
              {t('footer.terms')}
            </a>
            <a className={link} href={pagePath(lng, 'privacy')}>
              {t('footer.privacy')}
            </a>
            <a className={link} href={pagePath(lng, 'cookies')}>
              {t('footer.cookies')}
            </a>
            <a className={link} href={pagePath(lng, 'self-employed')}>
              {t('footer.selfEmployed')}
            </a>
            <button
              type="button"
              className={`${link} cursor-pointer border-0 bg-transparent p-0 text-left text-[16px] opacity-80`}
              onClick={openCookieSettings}
            >
              {t('footer.cookieSettings')}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-cream/35 pt-6 text-[14px] leading-[1.6]">
          <span>{t('footer.rights', { year })}</span>
          <span className="flex flex-col gap-1">
            <span>{t('footer.location')}</span>
            <span>{t('footer.seller', { name: config.sellerName, pinfl: config.sellerPinfl })}</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
