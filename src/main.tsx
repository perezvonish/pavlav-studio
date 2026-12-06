import type { ReactNode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { createI18n, toLanguage, type Language } from './i18n'
import './index.css'
import { loadLegalDoc } from './legal'
import { Soon } from './pages/Soon'
import { pageIds, routeFromPath, type PageId } from './routes'

const container = document.getElementById('root')!
// В сборке страница уже отрисована при пререндере: её язык и адрес записаны в <html lang data-page>
// (так же и у 404.html, который отдаётся на любом адресе); в dev-режиме берём их из адреса
const prerendered = container.firstElementChild !== null
const route = prerendered
  ? {
      lng: toLanguage(document.documentElement.lang),
      page: pageIds.find((p) => p === document.documentElement.dataset.page) ?? 'home',
    }
  : routeFromPath(location.pathname)

function mount(lng: Language, page: PageId, node: ReactNode, extra?: Record<Language, object>) {
  const app = (
    <App i18n={createI18n(lng, extra)} page={page}>
      {node}
    </App>
  )
  // Готовый HTML «оживляем», в dev-режиме рисуем с нуля
  if (prerendered) hydrateRoot(container, app)
  else createRoot(container).render(app)
}

async function start({ lng, page }: { lng: Language; page: PageId }) {
  if (page !== 'home') {
    const [{ Legal }, doc] = await Promise.all([import('./pages/Legal'), loadLegalDoc(lng, page)])
    mount(lng, page, <Legal page={page} doc={doc} />)
    return
  }
  // __COMING_SOON__ подставляется при сборке из config.comingSoon (см. vite.config.ts).
  // При true код ниже недостижим и вырезается — код и тексты лендинга не попадают в сборку.
  if (__COMING_SOON__) {
    mount(lng, page, <Soon />)
    return
  }
  const [{ Landing }, { landingResources }] = await Promise.all([import('./pages/Landing'), import('./i18n/landing')])
  mount(lng, page, <Landing />, landingResources)
}

void start(route)
