// Все документы сразу — для пререндера (src/entry-server.tsx)
import { languages } from '../i18n'
import { legalPages, type LegalDoc, type LegalLibrary } from './types'

const docs = import.meta.glob<{ default: LegalDoc }>(['./ru/*.ts', './uz/*.ts', './en/*.ts'], { eager: true })

export const legalLibrary = Object.fromEntries(
  languages.map((l) => [
    l,
    Object.fromEntries(
      legalPages.map((p) => {
        const doc = docs[`./${l}/${p}.ts`]
        if (!doc) throw new Error(`Нет документа ${l}/${p}`)
        return [p, doc.default]
      }),
    ),
  ]),
) as LegalLibrary
