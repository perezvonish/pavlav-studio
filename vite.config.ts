import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { config } from './src/config.ts'

/** Пока сайт закрыт (config.comingSoon) — заголовок и описание заглушки, страница не индексируется */
function comingSoonMeta(): Plugin {
  return {
    name: 'pavlav-coming-soon-meta',
    transformIndexHtml(html) {
      if (!config.comingSoon) return html
      return html
        .replace(/<title>[\s\S]*?<\/title>/, '<title>Pavlav Studio — скоро открытие</title>')
        .replace(
          /<meta\s+name="description"[\s\S]*?\/>/,
          '<meta name="description" content="Сайт Pavlav Studio скоро откроется. Мы на связи в Telegram и Instagram." />\n    <meta name="robots" content="noindex" />',
        )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), comingSoonMeta()],
  // При true сборщик вырезает ветку с лендингом в src/main.tsx
  define: {
    __COMING_SOON__: JSON.stringify(config.comingSoon),
  },
})
