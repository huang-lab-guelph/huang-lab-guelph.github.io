import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

/**
 * Serve `public/<dir>/index.html` for `/<dir>/` in the dev server, the way GitHub Pages and
 * `vite preview` do. Without this, Vite's SPA fallback answers static sub-apps such as
 * `/labbuddy/nmr-titration/` with the site's own index.html.
 */
function publicDirectoryIndex(): Plugin {
  return {
    name: 'public-directory-index',
    apply: 'serve',
    configureServer(server) {
      const publicDir = server.config.publicDir
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://localhost')
        const pathname = decodeURIComponent(url.pathname)
        if (pathname === '/' || path.extname(pathname)) return next()

        const dir = path.join(publicDir, pathname)
        if (!dir.startsWith(publicDir) || !fs.existsSync(path.join(dir, 'index.html'))) return next()

        if (!pathname.endsWith('/')) {
          // Relative links inside the sub-app need the trailing slash.
          res.statusCode = 301
          res.setHeader('Location', `${pathname}/${url.search}`)
          return res.end()
        }
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        fs.createReadStream(path.join(dir, 'index.html')).pipe(res)
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), publicDirectoryIndex()],
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
