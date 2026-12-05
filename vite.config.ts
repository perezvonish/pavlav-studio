import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { config } from './src/config.ts'

// Тег Google в <head> — только при сборке (vite build), чтобы локальная разработка не попадала в статистику.
// Ставится после скрипта редиректа по языку: при редиректе страница уйдёт раньше, чем загрузится счётчик.
function googleTag(id: string): Plugin {
  return {
    name: 'google-tag',
    apply: 'build',
    transformIndexHtml(html) {
      if (!id) return html
      if (!/^[A-Z]+-[A-Z0-9]+$/.test(id)) throw new Error(`googleTagId: неверный идентификатор «${id}»`)
      const tag = `<script async src="https://www.googletagmanager.com/gtm.js?id=${id}"></script>
    <script>
      window.dataLayer = window.dataLayer || []
      function gtag() { dataLayer.push(arguments) }
      gtag('js', new Date())
    </script>
    `
      if (!html.includes('<!--app-head-->')) throw new Error('index.html: не найдено «<!--app-head-->»')
      return html.replace('<!--app-head-->', `${tag}<!--app-head-->`)
    },
  }
}

// https://vite.dev/config/
// Сборка: vite build (браузер) → vite build --ssr (пререндер) → scripts/prerender.mjs; см. "build" в package.json
export default defineConfig({
  plugins: [react(), tailwindcss(), googleTag(config.googleTagId)],
  define: {
    // При true сборщик вырезает ветку с лендингом в src/main.tsx
    __COMING_SOON__: JSON.stringify(config.comingSoon),
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
})
