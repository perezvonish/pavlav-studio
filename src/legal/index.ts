// Тексты юридических документов: src/legal/<язык>/<страница>.ts. Русский — эталон, uz и en — переводы.
// В браузере грузится только открытый документ (отдельный чанк); при пререндере — все сразу (./all.ts).
import type { Language } from '../i18n'
import type { LegalDoc, LegalPageId } from './types'

const docs = import.meta.glob<{ default: LegalDoc }>(['./ru/*.ts', './uz/*.ts', './en/*.ts'])

export async function loadLegalDoc(lng: Language, page: LegalPageId): Promise<LegalDoc> {
  const load = docs[`./${lng}/${page}.ts`]
  if (!load) throw new Error(`Нет документа ${lng}/${page}`)
  return (await load()).default
}
