import { StrictMode, type ReactNode } from 'react'
import type { i18n as I18n } from 'i18next'
import { I18nextProvider } from 'react-i18next'
import { CookieBanner } from './components/CookieBanner'
import { PageContext } from './lib/page'
import type { PageId } from './routes'

/** Общая обёртка любой страницы — одинаковая в браузере и при пререндере */
export function App({ i18n, page, children }: { i18n: I18n; page: PageId; children: ReactNode }) {
  return (
    <StrictMode>
      <I18nextProvider i18n={i18n}>
        <PageContext value={page}>
          {children}
          <CookieBanner />
        </PageContext>
      </I18nextProvider>
    </StrictMode>
  )
}
