import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const routes = ['/', '/ca-partners', '/business-owners', '/investors', '/contact', '/privacy', '/404']

function prerenderPlugin() {
  return {
    name: 'ekara-prerender',
    apply: 'build',
    async closeBundle() {
      const { createServer } = await import('vite')
      const root = fileURLToPath(new URL('.', import.meta.url))
      const server = await createServer({
        root,
        server: { middlewareMode: true },
        appType: 'custom',
        plugins: [react()],
      })
      try {
        const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
        const dist = resolve(root, 'dist')
        const template = readFileSync(resolve(dist, 'index.html'), 'utf-8')
        for (const route of routes) {
          const { html, head } = render(route)
          const page = template
            .replace('<!--app-head-->', head)
            .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
          if (route === '/') {
            writeFileSync(resolve(dist, 'index.html'), page)
          } else if (route === '/404') {
            writeFileSync(resolve(dist, '404.html'), page)
          } else {
            const dir = resolve(dist, route.slice(1))
            mkdirSync(dir, { recursive: true })
            writeFileSync(resolve(dir, 'index.html'), page)
          }
        }
      } finally {
        await server.close()
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), prerenderPlugin()],
})
