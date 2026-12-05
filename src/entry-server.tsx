// Пререндер при сборке: превращает React-страницы в готовый HTML для каждого языка.
// Собирается отдельно (vite build --ssr), запускается из scripts/prerender.mjs; в браузер не попадает.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { I18nextProvider } from 'react-i18next'
import { config } from './config'
import { createI18n, languagePath, languages, type Language } from './i18n'
import { landingResources } from './i18n/landing'
import { Landing } from './pages/Landing'
import { Soon } from './pages/Soon'
import { buildHead, robotsTxt, sitemapXml } from './seo'

export { languagePath, languages, robotsTxt, sitemapXml }
export const comingSoon = config.comingSoon

export function render(lng: Language, { noindex = false } = {}) {
  const page = __COMING_SOON__ ? 'soon' : 'landing'
  const i18n = createI18n(lng, page === 'landing' ? landingResources : undefined)

  const html = renderToString(
    <StrictMode>
      <I18nextProvider i18n={i18n}>{page === 'landing' ? <Landing /> : <Soon />}</I18nextProvider>
    </StrictMode>,
  )
  const head = buildHead({ i18n, lng, page, noindex: noindex || page === 'soon' })
  return { html, head }
}
