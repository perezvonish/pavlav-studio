import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { config } from './src/config.ts'

// Тег Google больше не вставляется в <head>: он грузится только после согласия в плашке cookie (src/lib/consent.ts)

// https://vite.dev/config/
// Сборка: vite build (браузер) → vite build --ssr (пререндер) → scripts/prerender.mjs; см. "build" в package.json
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    // При true сборщик вырезает ветку с лендингом в src/main.tsx
    __COMING_SOON__: JSON.stringify(config.comingSoon),
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
})
