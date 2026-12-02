# HONEY LAB — Premium Honey Brand Website

*Pure. Golden. Straight from the Hive.*

A cinematic, fully responsive single-page website for a premium natural honey brand,
built with **React 19 + Vite + Tailwind CSS v4 + GSAP (ScrollTrigger, MotionPath) + Lenis + three.js**.
The hero features a real-time 3D honey bee rendered from the provided GLB model.

## Features
- Preloader (honey fills a hexagon), custom cursor, magnetic buttons, scroll progress bar
- Sticky navbar: transparent → frosted glass, hide on scroll down, active-section underline,
  Products mega-dropdown, full-screen mobile menu
- Sections: Hero (3D bee, jar, dipper, parallax), Premium Services / About (counters, reveals),
  Flower Pollinating (pinned scene, bee motion path, pollen), Products (filters, tilt cards,
  sizes, wishlist, fly-to-cart), Process (pinned horizontal scroll + drawn honey line),
  Benefits (+ comparison table), Gallery (lightbox + marquee), Reviews (Swiper),
  Recipes, Newsletter (hexagon confetti), Contact (form validation, map, FAQ), Footer, back-to-top
- Working cart: add / remove / quantity, slide-in drawer, persisted in `localStorage`
- Accessibility: semantic HTML, one H1, keyboard support, aria labels, `prefers-reduced-motion`
- SEO: meta + Open Graph tags, hexagon-bee favicon, Product JSON-LD

## Project structure
```
src/
  components/   Navbar, Hero, BeeCanvas, About, Pollinating, Products, Process, Benefits,
                Gallery, Reviews, Recipes, Newsletter, Contact, Footer, CartDrawer,
                Preloader, Cursor, BeeGuide, Decor, Social
  context/      CartContext.jsx (cart state + localStorage)
  data/         content.js (all copy, products, reviews, recipes)
  styles/       index.css (design tokens + component styles)
  utils/        anim.js (Lenis + GSAP helpers)
public/
  models/bee.glb    optimized 3D bee (3 MB, meshopt + webp)
  images/           photos (see images/CREDITS.md for licenses)
assets/honey_bee (1).glb   original 40 MB model (source, not served)
scripts/        check.mjs / domcheck.mjs / cartcheck.mjs (Playwright runtime checks)
output/preview/ screenshots
agent for save/ AI-agent progress & handoff notes
```

## Setup
```bash
npm install
npm run dev       # dev server at http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the build at http://localhost:4173
```

### Re-optimizing the 3D bee (optional)
```bash
npx @gltf-transform/cli optimize "assets/honey_bee (1).glb" public/models/bee.glb \
  --texture-compress webp --texture-size 1024 --compress meshopt \
  --simplify-ratio 0.05 --simplify-error 0.002
```

## Deploy
- **Vercel:** import the repo → framework "Vite" → build `npm run build`, output `dist`.
- **Netlify:** build command `npm run build`, publish directory `dist`.

## Credits
Photos: Wikimedia Commons (free licenses, listed in `public/images/CREDITS.md`).
