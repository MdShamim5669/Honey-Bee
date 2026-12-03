import { defineConfig, loadEnv } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Dev-only: serve the Vercel-style /api/*.js payment functions from `npm run dev`
// (same files Vercel deploys as serverless functions). Env vars come from .env / .env.local.
function devApi() {
  return {
    name: 'honeylab-dev-api',
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ''))
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://x')
        if (!url.pathname.startsWith('/api/')) return next()
        const file = path.resolve('api', url.pathname.slice(5).replace(/\/$/, '') + '.js')
        if (!file.startsWith(path.resolve('api')) || file.includes(`${path.sep}_lib${path.sep}`) || !fs.existsSync(file)) return next()
        try {
          const mod = await server.ssrLoadModule(file)
          await mod.default(req, res)
        } catch (e) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: e.message }))
        }
      })
    },
  }
}

// Vite config: React + Tailwind v4. three.js is split into its own chunk (lazy-loaded bee).
export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
  build: {
    chunkSizeWarningLimit: 900,
    // perf(9.6): split stable vendor code so it downloads in parallel and caches across deploys.
    rollupOptions: { output: { manualChunks(id) {
      if (!id.includes('node_modules') || id.includes('three')) return
      if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
      if (id.includes('gsap') || id.includes('lenis')) return 'anim'
    } } },
  },
})
