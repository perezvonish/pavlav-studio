import type { ReactNode } from 'react'
import logo from '../assets/img/logo-red.png'
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  BadgeIcon,
  CookieIcon,
  DocumentCheckIcon,
  DocumentIcon,
  InstagramIcon,
  PhoneIcon,
  ShieldIcon,
  TelegramIcon,
} from '../components/icons'
import { SiteFooter } from '../components/SiteFooter'
import { Scallop } from '../components/ui'
import { config, handles, links } from '../config'
import { useLocale } from '../i18n/hooks'
import { cn } from '../lib/format'
import { legalPages, type LegalDoc, type LegalPageId } from '../legal/types'
import { pagePath } from '../routes'

const tabIcon: Record<LegalPageId, ReactNode> = {
  terms: <DocumentIcon className="flex-none" />,
  privacy: <ShieldIcon className="flex-none" />,
  cookies: <CookieIcon className="flex-none" />,
  'self-employed': <BadgeIcon className="flex-none" />,
}

/** Юридическая страница: оглавление слева (≥900px), переключатель документов, нумерованные разделы */
export function Legal({ page, doc }: { page: LegalPageId; doc: LegalDoc }) {
  const { lng, t } = useLocale()
  const home = pagePath(lng, 'home')

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="container-page flex items-center justify-between gap-4 py-5">
        <a href={home} aria-label={t('common.homeLabel')}>
          <img className="block h-14 w-auto max-sm:h-11" src={logo} alt={t('common.logoAlt')} width={78} height={56} />
        </a>
        <a
          href={home}
          className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink px-5 py-3 font-bold text-ink no-underline hover:bg-ink/5 hover:text-ink"
        >
          <ArrowLeftIcon size={18} />
          <span>
            {t('legal.back')}
            <span className="whitespace-pre max-sm:hidden">{t('legal.backMore')}</span>
          </span>
        </a>
      </header>
      <Scallop />

      <main className="flex-1 px-gutter pt-[clamp(32px,5vw,72px)] pb-[clamp(48px,6vw,96px)]">
        <div className="grid grid-cols-[240px_minmax(0,760px)] justify-center gap-[clamp(32px,5vw,80px)] max-md:grid-cols-[minmax(0,1fr)]">
          <nav
            aria-label={t('legal.toc')}
            className="sticky top-6 flex flex-col gap-3 self-start rounded-[20px] bg-beige p-6 max-md:hidden"
          >
            <span className="text-[13px] font-bold tracking-[.16em] text-cherry uppercase">{t('legal.toc')}</span>
            {doc.sections.map((s, i) => (
              <a
                key={i}
                href={`#s${i + 1}`}
                className="text-[15px] leading-[1.4] font-semibold text-ink-muted no-underline hover:text-cherry"
              >
                {i + 1}. {s.title}
              </a>
            ))}
          </nav>

          <article className="flex min-w-0 flex-col gap-5">
            <DocTabs page={page} />
            <h1 className="mt-4 text-[clamp(34px,5vw,60px)] leading-[1.02] font-extrabold text-cherry">{doc.title}</h1>
            <p className="max-w-[640px] text-[clamp(17px,1.6vw,19px)] leading-[1.6]">{doc.lead}</p>
            <span className="text-[15px] text-ink-muted">{doc.edition}</span>
            {page === 'self-employed' && <CertificateCard />}
            <div>
              {doc.sections.map((s, i) => (
                <section key={i} id={`s${i + 1}`} className="flex scroll-mt-6 flex-col gap-3 border-t border-line py-7">
                  <h2 className="text-[clamp(20px,2.2vw,24px)] leading-[1.2] font-extrabold text-cherry">
                    <span className="text-rose">{i + 1}.</span> {s.title}
                  </h2>
                  {s.paragraphs.map((p, k) => (
                    <p key={k} className="text-[17px] leading-[1.7]">
                      {p}
                    </p>
                  ))}
                  {s.contacts && <ContactCards />}
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

/** Переключатель четырёх документов; на телефоне иконка над подписью */
function DocTabs({ page }: { page: LegalPageId }) {
  const { lng, t } = useLocale()
  const seg =
    'flex min-h-12 items-center justify-center gap-2 rounded-[14px] px-2.5 py-2 text-center font-bold no-underline max-sm:min-h-[60px] max-sm:flex-col max-sm:gap-1 max-sm:px-1'
  return (
    <nav
      aria-label={t('legal.docs')}
      className="grid max-w-[680px] grid-cols-4 gap-1 rounded-[18px] bg-beige p-1 text-[16px] max-sm:text-[12px]"
    >
      {legalPages.map((p) =>
        p === page ? (
          <span key={p} aria-current="page" className={cn(seg, 'bg-cherry text-cream shadow-[0_6px_16px_rgba(153,44,37,.25)]')}>
            {tabIcon[p]}
            <span>{t(`legal.tabs.${p}`)}</span>
          </span>
        ) : (
          <a key={p} href={pagePath(lng, p)} className={cn(seg, 'text-ink-muted hover:bg-cream/50 hover:text-cherry')}>
            {tabIcon[p]}
            <span>{t(`legal.tabs.${p}`)}</span>
          </a>
        ),
      )}
    </nav>
  )
}

const card = 'flex items-center gap-4 bg-beige text-ink no-underline hover:text-ink hover:bg-line/70 transition-colors'

/** Карточка-ссылка на справку о самозанятости (my.soliq.uz) */
function CertificateCard() {
  const { t } = useLocale()
  return (
    <a href={config.selfEmployedUrl} target="_blank" rel="noopener" className={cn(card, 'mb-2 rounded-[20px] px-5 py-[18px]')}>
      <span className="flex size-12 flex-none items-center justify-center rounded-[14px] bg-cherry text-cream">
        <DocumentCheckIcon size={24} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[17px] font-extrabold">{t('legal.certificate')}</span>
        <span className="text-[14px] text-ink-muted">{t('legal.certificateHint')}</span>
      </span>
      <ArrowUpRightIcon className="flex-none text-cherry" />
    </a>
  )
}

/** Контакты карточками: телефон, Telegram-канал, Instagram */
function ContactCards() {
  const { t } = useLocale()
  const items = [
    { href: links.phone, label: t('legal.phone'), value: config.phone, icon: <PhoneIcon size={22} /> },
    { href: links.channel, label: t('legal.channel'), value: `@${handles.channel}`, icon: <TelegramIcon size={22} /> },
    { href: links.instagram, label: t('legal.instagram'), value: `@${handles.instagram}`, icon: <InstagramIcon size={22} /> },
  ]
  return (
    <div className="flex flex-col gap-2.5">
      {items.map((c) => {
        const external = c.href.startsWith('http')
        return (
          <a
            key={c.href}
            href={c.href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener' : undefined}
            className={cn(card, 'rounded-[18px] py-3.5 pr-[18px] pl-3.5')}
          >
            <span className="flex size-11 flex-none items-center justify-center rounded-full bg-cherry text-cream">
              {c.icon}
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[13px] font-bold tracking-[.12em] text-ink-muted uppercase">{c.label}</span>
              <span className="text-[18px] font-extrabold text-cherry">{c.value}</span>
            </span>
            <ArrowUpRightIcon className="flex-none text-cherry" />
          </a>
        )
      })}
    </div>
  )
}
