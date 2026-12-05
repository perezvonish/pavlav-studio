import { StrictMode, type ReactNode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { I18nextProvider } from 'react-i18next'
import { createI18n, languageFromPath, toLanguage } from './i18n'
import './index.css'
import { Soon } from './pages/Soon'

const container = document.getElementById('root')!
// В сборке страница уже отрисована при пререндере (её язык — в <html lang>, в т. ч. у 404.html);
// в dev-режиме язык берём из адреса: / — ru, /uz/ — uz, /en/ — en
const prerendered = container.firstElementChild !== null
const lng = prerendered ? toLanguage(document.documentElement.lang) : languageFromPath(location.pathname)

function mount(i18n: ReturnType<typeof createI18n>, page: ReactNode) {
  const app = (
    <StrictMode>
      <I18nextProvider i18n={i18n}>{page}</I18nextProvider>
    </StrictMode>
  )
  // Готовый HTML «оживляем», в dev-режиме рисуем с нуля
  if (prerendered) hydrateRoot(container, app)
  else createRoot(container).render(app)
}

// __COMING_SOON__ подставляется при сборке из config.comingSoon (см. vite.config.ts).
// При true ветка с лендингом вырезается целиком — его код и тексты не попадают в сборку.
if (__COMING_SOON__) {
  mount(createI18n(lng), <Soon />)
} else {
  void Promise.all([import('./pages/Landing'), import('./i18n/landing')]).then(
    ([{ Landing }, { landingResources }]) => mount(createI18n(lng, landingResources), <Landing />),
  )
}
