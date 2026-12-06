// SEO-теги <head> для пререндера (scripts/prerender.mjs → src/entry-server.tsx):
// title, description, canonical, hreflang, robots, Open Graph, Twitter, JSON-LD, плюс robots.txt и sitemap.xml.
import type { i18n as I18n } from 'i18next'
import { config, goatIds, links } from './config'
import { languages, ogLocale, type Language } from './i18n'
import { goatMedia } from './lib/media'
import { pagePath, type PageId } from './routes'

/** Что отрисовано: лендинг, заглушка или юридический документ */
export type PageKind = 'landing' | 'soon' | 'legal'

const site = config.siteUrl
const absolute = (path: string) => (/^https?:\/\//.test(path) ? path : `${site}${path}`)

/** Картинка превью для соцсетей и мессенджеров (public/og-image.jpg, 1200×630) */
const ogImage = { url: `${site}/og-image.jpg`, width: 1200, height: 630, type: 'image/jpeg' }

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const meta = (attr: 'name' | 'property', key: string, content: string | number) =>
  `<meta ${attr}="${key}" content="${esc(String(content))}" />`

/** JSON внутри <script>: экранируем «<», чтобы строка не закрыла тег */
const jsonLd = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

interface HeadOptions {
  i18n: I18n
  lng: Language
  page: PageId
  kind: PageKind
  title: string
  description: string
  /** Страница не должна индексироваться (404, заглушка) */
  noindex?: boolean
}

export function buildHead(options: HeadOptions): string {
  const { lng, page, title, description, noindex } = options
  const url = absolute(pagePath(lng, page))

  const tags = [
    `<title>${esc(title)}</title>`,
    meta('name', 'description', description),
    noindex
      ? meta('name', 'robots', 'noindex, follow')
      : meta('name', 'robots', 'index, follow, max-image-preview:large'),
    `<link rel="canonical" href="${esc(url)}" />`,
    ...languages.map((l) => `<link rel="alternate" hreflang="${l}" href="${esc(absolute(pagePath(l, page)))}" />`),
    `<link rel="alternate" hreflang="x-default" href="${esc(absolute(pagePath('ru', page)))}" />`,

    // Open Graph — превью в Telegram, Instagram, Facebook, WhatsApp
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', config.siteName),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:locale', ogLocale[lng]),
    ...languages.filter((l) => l !== lng).map((l) => meta('property', 'og:locale:alternate', ogLocale[l])),
    meta('property', 'og:image', ogImage.url),
    meta('property', 'og:image:type', ogImage.type),
    meta('property', 'og:image:width', ogImage.width),
    meta('property', 'og:image:height', ogImage.height),
    meta('property', 'og:image:alt', config.siteName),

    // Twitter / X
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', ogImage.url),

    jsonLd(structuredData({ ...options, url })),
  ]
  return tags.join('\n    ')
}

/** Schema.org: организация, сайт, страница и (на лендинге) козочки как товары с предзаказом */
function structuredData({ i18n, lng, kind, title, description, url }: HeadOptions & { url: string }) {
  const t = i18n.t
  const org = {
    '@type': 'Organization',
    '@id': `${site}/#organization`,
    name: config.siteName,
    url: `${site}/`,
    logo: `${site}/icon-512.png`,
    telephone: config.phone,
    sameAs: [links.channel, links.instagram],
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${site}/#website`,
    url: `${site}/`,
    name: config.siteName,
    inLanguage: [...languages],
    publisher: { '@id': org['@id'] },
  }
  const webpage = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: lng,
    isPartOf: { '@id': website['@id'] },
    about: { '@id': org['@id'] },
  }
  const products =
    kind === 'landing'
      ? goatIds.map((id) => ({
          '@type': 'Product',
          '@id': `${url}#goat-${id}`,
          name: t(`goats.items.${id}.name`),
          description: t(`goats.items.${id}.description`),
          image: Object.values(goatMedia[id].photos).map((p) => absolute(p.src)),
          brand: { '@type': 'Brand', name: config.siteName },
          offers: {
            '@type': 'Offer',
            url: `${url}#predzakaz`,
            price: config.pricePerGoat,
            priceCurrency: 'UZS',
            availability: 'https://schema.org/PreOrder',
            seller: { '@id': org['@id'] },
          },
        }))
      : []

  return { '@context': 'https://schema.org', '@graph': [org, website, webpage, ...products] }
}

export function robotsTxt(): string {
  // Заглушку не прячем от роботов: noindex в её <head> работает, только если страницу можно прочитать
  const lines = ['User-agent: *', 'Allow: /']
  if (!config.comingSoon) lines.push('', `Sitemap: ${site}/sitemap.xml`)
  return lines.join('\n') + '\n'
}

/** sitemap.xml: все страницы всех языков, у каждой — ссылки на её языковые версии */
export function sitemapXml(pages: PageId[], lastmod: string): string {
  const urls = pages.flatMap((page) => {
    const alternates = [
      ...languages.map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(pagePath(l, page))}" />`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(pagePath('ru', page))}" />`,
    ].join('\n')
    return languages.map(
      (l) =>
        `  <url>\n    <loc>${absolute(pagePath(l, page))}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
    )
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}
