// Согласие на cookie и загрузка Google Analytics.
// Политика cookie обещает: пока посетитель не нажал «Хорошо», аналитика не загружается.
// Выбор — в localStorage['pavlav-cookie-consent']: 'all' (с аналитикой) | 'necessary' (без неё).
import { config } from '../config'

export const CONSENT_STORAGE_KEY = 'pavlav-cookie-consent'
/** Событие «показать плашку снова» — кнопка «Настройки cookie» в футере */
export const COOKIE_SETTINGS_EVENT = 'pavlav:cookie-settings'

export type Consent = 'all' | 'necessary'

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_STORAGE_KEY)
    return v === 'all' || v === 'necessary' ? v : null
  } catch {
    return null
  }
}

export function saveConsent(v: Consent) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, v)
  } catch {
    // приватный режим — плашка появится снова при следующем заходе
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    __pavlavAnalytics?: boolean
  }
}

/** Загружает тег Google. Только в собранном сайте: npm run dev в статистику не попадает */
export function loadAnalytics() {
  const id = config.googleTagId.trim()
  if (!import.meta.env.PROD || !id || window.__pavlavAnalytics) return
  window.__pavlavAnalytics = true

  const dataLayer = (window.dataLayer = window.dataLayer || [])
  const script = document.createElement('script')
  script.async = true

  if (id.startsWith('GTM-')) {
    // Контейнер Google Tag Manager — стандартный сниппет
    dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`
  } else {
    // Тег GA4 (G-…)
    const gtag: (...args: unknown[]) => void = function () {
      // gtag кладёт в dataLayer именно объект arguments, не массив
      dataLayer.push(arguments)
    }
    gtag('js', new Date())
    gtag('config', id)
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  }
  document.head.appendChild(script)
}

/** Отказ после согласия: стираем cookie Google Analytics (_ga, _ga_…) и перезагружаем страницу без счётчика */
export function revokeAnalytics() {
  if (!window.__pavlavAnalytics) return
  const host = location.hostname
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0].trim()
    if (!name.startsWith('_ga') && !name.startsWith('_gid')) continue
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`
    }
  }
  location.reload()
}
