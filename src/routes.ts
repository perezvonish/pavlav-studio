// Адреса страниц. У каждого языка свой префикс: / (ru), /uz/, /en/.
//   главная            /            /uz/            /en/
//   документы          /terms       /uz/terms       /en/terms   (и privacy, cookies, self-employed)
// При сборке каждая страница пререндерится в свой файл: index.html, terms.html, uz/terms.html…
// nginx отдаёт /terms из terms.html (try_files $uri.html).
import { languagePrefix, languages, toLanguage, type Language } from './i18n'
import { legalPages, type LegalPageId } from './legal/types'

/** home — лендинг (или заглушка при comingSoon) */
export type PageId = 'home' | LegalPageId
export const pageIds: PageId[] = ['home', ...legalPages]

export const isLegalPage = (page: PageId): page is LegalPageId => page !== 'home'

export function pagePath(lng: Language, page: PageId): string {
  return page === 'home' ? languagePrefix[lng] : `${languagePrefix[lng]}${page}`
}

/** Файл в dist/ для страницы */
export function pageFile(lng: Language, page: PageId): string {
  const dir = lng === 'ru' ? '' : `${lng}/`
  return page === 'home' ? `${dir}index.html` : `${dir}${page}.html`
}

/** Язык и страница по адресу — для dev-режима (в сборке они записаны в <html lang data-page>) */
export function routeFromPath(pathname: string): { lng: Language; page: PageId } {
  const parts = pathname.split('/').filter(Boolean)
  const lng = languages.includes(parts[0] as Language) ? toLanguage(parts.shift()) : 'ru'
  const page = pageIds.find((p) => p === parts[0]?.replace(/\.html$/, '')) ?? 'home'
  return { lng, page }
}
