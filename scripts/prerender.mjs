// Пререндер после сборки: готовый HTML для каждой страницы каждого языка + 404, robots.txt и sitemap.xml.
// Запускается из "npm run build" после `vite build` и `vite build --ssr src/entry-server.tsx`.
//   /            → index.html          /terms     → terms.html
//   /uz/         → uz/index.html       /uz/terms  → uz/terms.html   (nginx: try_files $uri $uri.html)
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, routes, robotsTxt, sitemap } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = await readFile(join(dist, 'index.html'), 'utf8')
for (const mark of ['<html lang="ru">', '<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(mark)) throw new Error(`index.html: не найдено «${mark}»`)
}

function page(lng, pageId, options) {
  const { html, head } = render(lng, pageId, options)
  return template
    .replace('<html lang="ru">', `<html lang="${lng}" data-page="${pageId}">`)
    .replace(/\s*<title>[^<]*<\/title>/, '') // заголовок-заглушка для dev-режима
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html)
}

async function write(path, content) {
  const file = join(dist, path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, content)
  console.log(`  ${path}`)
}

console.log('prerender:')
for (const { lng, page: pageId, file } of routes) {
  await write(file, page(lng, pageId))
}
// 404: та же главная (с неё можно продолжить), но с кодом 404 от nginx и noindex
await write('404.html', page('ru', 'home', { noindex: true }))
await write('robots.txt', robotsTxt())
const xml = sitemap(new Date().toISOString().slice(0, 10))
if (xml) await write('sitemap.xml', xml)

await rm(ssrDir, { recursive: true, force: true })
