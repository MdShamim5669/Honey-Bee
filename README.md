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

## Payments (Stripe + SSLCommerz)

Checkout lives in the cart drawer (`src/components/Checkout.jsx`). Prices are always recomputed
on the server (`api/_lib/pricing.js`) — the browser only sends product id, size and quantity.

| Endpoint | Purpose |
|---|---|
| `POST /api/stripe/create-checkout-session` | Creates a Stripe-hosted Checkout page (USD) |
| `GET /api/stripe/verify?session_id=cs_...` | Confirms the payment server-side after redirect |
| `POST /api/sslcommerz/init` | Creates an SSLCommerz session (bKash, Nagad, Rocket, cards) in BDT |
| `POST /api/sslcommerz/success · fail · cancel · ipn` | Gateway callbacks; success/IPN are validated with the SSLCommerz validation API |

Setup:
1. `cp .env.example .env.local` and fill in the values (never commit them).
2. Stripe: set `STRIPE_SECRET_KEY` (use `sk_test_...` for testing; test card `4242 4242 4242 4242`).
3. SSLCommerz: leave `SSLCZ_STORE_ID` / `SSLCZ_STORE_PASSWORD` empty to use the public sandbox,
   or set your own store and `SSLCZ_IS_LIVE=true` for real payments.
4. `npm run dev` serves `/api/*` through a Vite middleware; on Vercel, the `api/` folder deploys as serverless functions.
   (Netlify needs an adapter — the functions use plain Node `req`/`res`.)

### Orders database

Every checkout is saved as an order (`api/_lib/orders.js`): `pending` at checkout, then `paid` /
`failed` / `cancelled` after the gateway confirms (a paid order never goes back).

- Production (Vercel): set `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (or Vercel KV's
  `KV_REST_API_URL` + `KV_REST_API_TOKEN`).
- Without them, orders go to `.data/orders.json` (dev only; git-ignored).
- `GET /api/orders/status?ref=HL...` — public, minimal order status.
- `GET /api/orders/list?limit=50` with header `x-admin-key: <ORDERS_ADMIN_KEY>` — admin list (disabled if the key isn't set).

After payment, the site shows a result banner (`src/components/PaymentResult.jsx`) and clears the cart on success.

E2E check: `npm run dev -- --port 5180` then `CHROME=$(which chromium) node scripts/paycheck.mjs`.


## Stripe extras
- `GET /api/stripe/health` → `{ available, mode, webhook }`. The checkout disables the card option when Stripe isn't configured.
- `POST /api/stripe/webhook` → marks orders paid/failed/cancelled. In Stripe Dashboard → Developers → Webhooks add `https://<your-site>/api/stripe/webhook` with events `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`, then set `STRIPE_WEBHOOK_SECRET` (whsec_...).
- Local tests (no network): `node "agent for save/scripts/stripecheck.mjs"`
