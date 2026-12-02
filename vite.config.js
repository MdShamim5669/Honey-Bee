import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite config: React + Tailwind v4. three.js is split into its own chunk (lazy-loaded bee).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 900,
    // perf(9.6): split stable vendor code so it downloads in parallel and caches across deploys.
    rollupOptions: { output: { manualChunks(id) {
      if (!id.includes('node_modules') || id.includes('three')) return
      if (id.includes('react')) return 'react'
      if (id.includes('gsap') || id.includes('lenis')) return 'anim'
      if (id.includes('swiper')) return 'swiper'
    } } },
  },
})
