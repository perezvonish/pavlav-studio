import type { Language } from '../i18n'

/** Юридические страницы: адрес без языкового префикса — /terms, /uz/terms, /en/terms */
export const legalPages = ['terms', 'privacy', 'cookies', 'self-employed'] as const
export type LegalPageId = (typeof legalPages)[number]

export interface LegalSection {
  /** Заголовок без номера: номер раздела ставится по порядку */
  title: string
  /** Пункты; номер пункта («1.1») — часть текста */
  paragraphs: string[]
  /** Вместо пунктов (или после них) — карточки контактов: телефон, Telegram-канал, Instagram */
  contacts?: boolean
}

export interface LegalDoc {
  /** Заголовок страницы (h1) */
  title: string
  /** Подзаголовок; он же description для поисковиков */
  lead: string
  /** «Редакция от …» */
  edition: string
  sections: LegalSection[]
}

export type LegalLibrary = Record<Language, Record<LegalPageId, LegalDoc>>
