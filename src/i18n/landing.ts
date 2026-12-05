// Тексты лендинга. Импортируются только вместе с лендингом,
// поэтому при comingSoon: true не попадают в сборку.
import type { Language } from '.'
import en from './locales/en/landing'
import ru from './locales/ru/landing'
import uz from './locales/uz/landing'

export const landingResources: Record<Language, object> = { ru, uz, en }
