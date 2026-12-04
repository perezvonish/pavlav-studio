// Подключает тексты лендинга. Импортируется только из pages/Landing.tsx,
// поэтому при comingSoon: true вместе с лендингом не попадает в сборку.
import i18n from '.'
import en from './locales/en/landing'
import ru from './locales/ru/landing'
import uz from './locales/uz/landing'

for (const [lng, dict] of Object.entries({ ru, uz, en })) {
  i18n.addResourceBundle(lng, 'translation', dict, true, true)
}
