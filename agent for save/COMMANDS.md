# COMMANDS

### 1. Git setup + clone
$ git config --global ... ; Configured git credentials (token hidden); git clone https://github.com/MdShamim5669/Honey-Bee.git project
Result: SUCCESS — repo had only assets/honey_bee (1).glb and .gitattributes

### 2. Inspect GLB
$ python3 (parse glb json header)
Result: 1 mesh, 3 textures (jpeg color, jpeg ORM, png normal), KHR_mesh_quantization + EXT_meshopt_compression, no animations

### 3. Create structure/scripts
$ mkdir ...; pdftotext instructions → agent for save/AI_AGENT_INSTRUCTIONS.md (token redacted)
Result: SUCCESS

### 4. Install deps (session #2)
$ npm install react react-dom gsap lenis three swiper lucide-react ; npm install -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite
Result: SUCCESS — see package.json (Vite 8, React 19, Tailwind 4 via @tailwindcss/vite)

### 5. Optimize GLB
$ (cd /tmp/gt && npm i @gltf-transform/cli)   # temp tool, NOT a project dep
$ gltf-transform optimize "assets/honey_bee (1).glb" public/models/bee.glb --texture-compress webp --texture-size 1024 --compress meshopt --simplify-ratio 0.05 --simplify-error 0.002
Result: SUCCESS — 40.1 MB → 3.09 MB, ~240k tris (was 2.7M). three.js needs MeshoptDecoder.

### 6. Install + build (session #11)
$ npm install && npm run build
Result: SUCCESS — build passes

### 7. Session #17 install + build + cart check
$ npm install && npm run build ; npx vite preview --port 4173 & ; CHROME=$(command -v chromium) node scripts/cartcheck.mjs
Result: SUCCESS — build OK; cart add/drawer/qty/remove/localStorage OK, no page errors (first run waited only 1.2s → drawer not yet open; fixed wait to 3s)

### 8. Session #18 final QA
$ npm install && npm run build ; npx vite preview --port 4173 & ; CHROME=$(command -v chromium) node scripts/domcheck.mjs ; node scripts/rmcheck.mjs
Result: SUCCESS — build OK; no console/page errors; no mobile overflow; reduced-motion OK; screenshots in output/preview/

### 9. Session #20 resize images (9.5)
Result: images were already recompressed by the previous session's auto-push (commit 7ba0368): public/images 2.3 MB → 912 KB, originals in archive/images-before-perf/. My duplicate resize was discarded (rebase conflict on binaries; kept origin's smaller files).

### 10. Re-optimize GLB (9.2)
$ (cd /tmp/gt && npm i @gltf-transform/cli) ; gltf-transform optimize "assets/honey_bee (1).glb" /tmp/bee.glb --texture-compress webp --texture-size 512 --compress meshopt --simplify-ratio 0.02 --simplify-error 0.004
Result: SUCCESS (session #21) — 3.09 MB → 1.62 MB (105k tris, 512px webp textures). Stronger simplify (ratio 0.01 / lock-border off) only reached ~1.46 MB with visible-risk, so kept 1.62 MB version.

### S22. Session #22 (step 9.6)
$ npm install && npm run build  -> SUCCESS (before: react chunk 309KB raw incl. lucide, swiper preloaded)
$ edit Reviews.jsx -> lazy ReviewsSlider.jsx; vite.config.js react regex; npm run build -> SUCCESS (react 218KB, swiper lazy)
$ npx vite preview --port 4173; CHROME=$(which chromium) node scripts/domcheck.mjs -> bee canvas OK desktop+mobile, all sections present
$ CHROME=$(which chromium) node scripts/swcheck.mjs -> DCL 126ms, 5 slides after scrolling to #reviews

### Session #28
$ npm install && npm run build
Result: SUCCESS — built in 1.2s after guide bee 380px + wider orbit + stronger flap.

### Session #29
$ npm ci && npm run build
Result: SUCCESS
$ vite preview + playwright (system chromium) screenshots at 390x844
Result: SUCCESS - .bee-guide display none, no horizontal overflow

### S32. Session #32 payment tests
$ npm install && npm run build  -> SUCCESS
$ STRIPE_SECRET_KEY=sk_test_mock STRIPE_API_BASE=http://127.0.0.1:4010 npx vite --port 5180 (+ /tmp mock Stripe server)
$ curl POST /api/stripe/create-checkout-session -> SUCCESS url returned; verify -> paid:true; bad product -> 400 "Unknown product or size"
$ curl POST /api/sslcommerz/init -> SUCCESS sandbox GatewayPageURL (BDT 4920); success with bogus val_id -> redirect payment=fail INVALID_TRANSACTION; fail -> 303
$ CHROME=$(which chromium) node scripts/paycheck.mjs -> SUCCESS redirected to sandbox.sslcommerz.com, 0 page errors; screenshot output/preview/checkout-form.png

### Session #33 — final verification
$ npm install && npm run build
Result: SUCCESS — built in ~0.8s
$ git grep for token/key patterns; git ls-files .env*
Result: SUCCESS — only .env.example tracked, no secrets
$ npx vite --port 5199 + curl / and POST /api/sslcommerz/init, /api/stripe/create-checkout-session with empty cart
Result: SUCCESS — home 200, APIs return {"error":"Cart is empty"} validation

### Session #34 — orders store (step 13)
$ npm ci && npm run build
Result: SUCCESS — built in 1.2s
$ ORDERS_ADMIN_KEY=<SECRET> npx vite --port 5201; curl POST /api/sslcommerz/init (wildflower 500g x2)
Result: SUCCESS — sandbox URL, order saved as pending in .data/orders.json
$ curl /api/orders/status?ref=..., ?ref=bad, /api/orders/list (no key / with key), POST /api/sslcommerz/ipn status=FAILED
Result: SUCCESS — pending→failed; bad ref 400; list 401 without key, 200 with key
$ node test: createOrder→paid→failed stays paid; unknown ref → null
Result: SUCCESS
Note: do NOT use `pkill -f vite` in the same bash call — it killed the tool shell (exit 143).

### S36-1. Re-clone + install + test Stripe hardening (session #36)
$ git clone ... (credentials configured, token hidden); npm ci; node "agent for save/scripts/stripecheck.mjs"; npm run build
Result: SUCCESS — 12/12 Stripe checks pass, build passes.
