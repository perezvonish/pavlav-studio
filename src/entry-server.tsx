// Пререндер при сборке: превращает React-страницы в готовый HTML для каждого языка и адреса.
// Собирается отдельно (vite build --ssr), запускается из scripts/prerender.mjs; в браузер не попадает.
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { config } from './config'
import { createI18n, languages, type Language } from './i18n'
import { landingResources } from './i18n/landing'
import { legalLibrary } from './legal/all'
import { Landing } from './pages/Landing'
import { Legal } from './pages/Legal'
import { Soon } from './pages/Soon'
import { pageFile, pageIds, type PageId } from './routes'
import { buildHead, robotsTxt, sitemapXml } from './seo'

export { robotsTxt }

/** Все страницы для пререндера: язык × адрес */
export const routes = languages.flatMap((lng) => pageIds.map((page) => ({ lng, page, file: pageFile(lng, page) })))

/** В sitemap — все адреса; пока сайт закрыт заглушкой, sitemap не публикуется (см. robots.txt) */
export const sitemap = (lastmod: string) => (config.comingSoon ? null : sitemapXml(pageIds, lastmod))

export function render(lng: Language, page: PageId, { noindex = false } = {}) {
  if (page !== 'home') {
    const doc = legalLibrary[lng][page]
    const i18n = createI18n(lng)
    const html = renderToString(
      <App i18n={i18n} page={page}>
        <Legal page={page} doc={doc} />
      </App>,
    )
    const title = `${doc.title} — ${i18n.t('legal.titleSuffix')}`
    return { html, head: buildHead({ i18n, lng, page, kind: 'legal', title, description: doc.lead, noindex }) }
  }

  if (__COMING_SOON__) {
    const i18n = createI18n(lng)
    const html = renderToString(
      <App i18n={i18n} page={page}>
        <Soon />
      </App>,
    )
    const t = i18n.t
    const head = buildHead({
      i18n,
      lng,
      page,
      kind: 'soon',
      title: t('meta.soonTitle'),
      description: t('meta.soonDescription'),
      noindex: true,
    })
    return { html, head }
  }

  const i18n = createI18n(lng, landingResources)
  const html = renderToString(
    <App i18n={i18n} page={page}>
      <Landing />
    </App>,
  )
  const t = i18n.t
  const head = buildHead({
    i18n,
    lng,
    page,
    kind: 'landing',
    title: t('meta.title'),
    description: t('meta.description'),
    noindex,
  })
  return { html, head }
}
