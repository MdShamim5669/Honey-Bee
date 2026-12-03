# DECISIONS

### 1. Where progress vs website code lives
Decision: Website code in repo root; agent logs/scripts in `agent for save/` folder of the same repo.
Why: User said "save progress in the progress repo, website work in the honey bee website repo", but only
one repo (Honey-Bee) was given/exists, and the user had created an "agent for save" folder in it.

### 2. Tech stack
Decision: Option A — React + Vite + Tailwind CSS + GSAP (ScrollTrigger, MotionPath) + Lenis + three.js (for the GLB bee) + Swiper + lucide-react.
Why: Recommended by the task; three.js needed to render the user's GLB bee model.
Framer Motion skipped: GSAP covers all animations (fewer deps).

### 3. 3D bee
Decision: Render the GLB with three.js in the hero; optimized copy (resized webp textures) in public/models/.
Why: Original is 40 MB — too heavy for web. Model has no animation/separate wings, so "flapping"
is simulated with a fast micro-buzz + hover sine; original kept in assets/.

### 4. Images (session #3)
Decision: No AI image generation. Use free-licensed photos downloaded from Wikimedia Commons / or CSS+SVG illustrations + the 3D bee.
Why: Session #2 was stopped by a usage policy while generating AI photos; avoid repeating that path.

### 5. Auto-push loop (session #8)
Decision: skip the background autopush loop; push manually after each file batch.
Why: several sessions were stopped by usage policy around long-running/background commands; manual pushes are cheaper.

### Perf 9.6: lazy Swiper
Decision: load the Reviews Swiper slider via React.lazy + IntersectionObserver (800px margin); header/press marquee stay eager so reveals and anchors keep working.
Why: removes ~30 KB gz JS + 2 KB CSS from first load. Revisit if: slider must be visible without JS.

### Stripe hardening (session #36)
Decision: no Stripe SDK; manual webhook signature check (HMAC-SHA256 over `t.rawBody`, 300s tolerance, timingSafeEqual). Health endpoint does a format-only key check (no network call, never returns the key). Tests use local mocks only — no live Stripe calls or real card data (session #35 was stopped while testing a live endpoint).
