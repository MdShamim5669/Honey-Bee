# PROGRESS

## ⚡ QUICK STATE (read this first; update at EVERY checkpoint)
- Overall: DONE (all steps incl. Step 12 payments, Step 13 orders DB, Step 14 Stripe hardening; session #36).
- Current: none — all planned steps done.
- Last action: Session #36 redid Step 14 (session #35 was stopped by usage policy before pushing): Stripe key validation (api/_lib/stripe.js stripeKeyInfo), GET /api/stripe/health, signed POST /api/stripe/webhook (STRIPE_WEBHOOK_SECRET, HMAC-SHA256, 5-min tolerance), checkout UI disables the Stripe option when health says unavailable. Local tests: `node "agent for save/scripts/stripecheck.mjs"` all pass; build passes.
- NEXT ACTION: Nothing required. Optional for production: set STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, UPSTASH_REDIS_REST_URL/TOKEN, ORDERS_ADMIN_KEY in Vercel env; add webhook endpoint in Stripe Dashboard. Test only with sk_test_ keys / mocks (never real cards).
- Project runs?: YES — npm ci + npm run build pass (session #36)
- Last updated: 2026-12-03 11:20 (Asia/Dhaka) by Session #36

## Repo layout (IMPORTANT)
- Website source code = repo ROOT (Vite + React project: src/, public/, package.json).
- Agent progress/handoff files = `agent for save/` folder (PROGRESS.md, COMMANDS.md,
  DECISIONS.md, AI_AGENT_INSTRUCTIONS.md, scripts/checkpoint.sh, scripts/autopush.sh).
- Checkpoint: `"./agent for save/scripts/checkpoint.sh" "wip(x.y): message"` (run from repo root).
- Original 3D bee model: `assets/honey_bee (1).glb` (40 MB, meshopt, 3 textures, NO animations, 1 mesh).

## Task (copied exactly from the user)
User chat message (Bangla, translated): "GLB file 'honey_bee'. What to do is in the task.
Save progress to the progress repo and do the website work in the Honey Bee website repo.
Do the whole job according to the task." Only ONE repo was given (MdShamim5669/Honey-Bee),
which had an "agent for save" folder → see DECISIONS.md #1.

Task text from the instructions PDF:

```
TASK ===================================================================== PROMPT: PREMIUM HONEY-
BEE BRAND WEBSITE ("HONEY LAB") Copy everything below and paste it into your AI website builder
(Claude, ChatGPT, Cursor, v0, Bolt, Lovable, etc.)
===================================================================== ROLE You are a senior
creative front-end developer and award-winning UI/UX designer (Awwwards / FWA level). Build a
complete, production-ready, multi-section, fully responsive website for a premium natural honey
brand called "HONEY LAB" (tagline: "Pure. Golden. Straight from the Hive."). The site must feel as
pure, golden, warm, and natural as the honey itself, and it must look like a high-end luxury food
brand, not a template.--------------------------------------------------------------------1.
REFERENCE STYLE (based on the reference video)-----------------------------------------------------
----------------- Hero: warm honey-yellow background, big bold serif title "HONEY LAB" on the left,
a short subtitle, a dark pill "Shop Now" button and an outlined "Learn More" button. On the right:
a realistic flying honey bee, a glass honey jar, and a wooden honey dipper dripping honey.
Honeycomb (hexagon) shapes decorate the corners.- Under the hero, the section heading "Premium
Services" slides up in a clean white/cream area.- On scroll, a cinematic transition into a full-
width scene: a bee pollinating a pink/white wildflower in a soft, sunlit meadow (bokeh background),
with the text "Flower Pollinating" and a "Learn More" button on the left.- Scrolling further, the
next section, "Premium Honey", shows golden honey jars with a bee landing on a jar lid, honey drops
falling, and soft golden light.- The feel: slow, smooth, premium, cinematic, with parallax depth
(foreground bee moves faster than the background).- Navbar: clean, light, sticky, logo left, links
in the center, search, cart, and a dark pill "Sign Up" button on the right.------------------------
--------------------------------------------2. TECH STACK------------------------------------------
---------------------------- Option A (recommended): React + Vite (or Next.js) + Tailwind CSS +
GSAP (ScrollTrigger, ScrollSmoother or Lenis) + Framer Motion.- Option B (single file): HTML5 +
CSS3 + vanilla JS + GSAP + ScrollTrigger + Lenis from a CDN.- Smooth scrolling: Lenis (lerp ~0.08,
smooth wheel, touch friendly).- Icons: Lucide or Phosphor. Fonts: Google Fonts.- Clean, commented,
componentized code. No broken links, no console errors. Lighthouse target: 90+ in Performance,
Accessibility, Best Practices, and SEO.------------------------------------------------------------
--------3. BRAND DESIGN SYSTEM--------------------------------------------------------------------
Colors:--honey-gold:    #F5B301 (primary)--amber:          #E09200 (hover / accents)--deep-amber:
#B8650A--light-honey:   #FFE38A--cream:         #FFF8E7 (section backgrounds)--wax-white:
#FFFDF7--dark-brown:    #2B1A0E (text, dark buttons, footer)--leaf-green:     #6B8E23 (small
natural accents only) Gradients: radial golden glow (#FFE38A -> #F5B301), and a warm "sunlight"
overlay for the image sections. Typography: Headings: "Playfair Display" or "Cormorant Garamond"
(elegant serif) Body: "Inter" or "Poppins" (clean sans-serif) Accent/script (small taglines like
"Daily dose of sweetness"): "Dancing Script" or "Great Vibes" Fluid type scale using clamp(); hero
title clamp(3rem, 8vw, 7rem). UI details:- Pill buttons (border-radius: 999px), dark-brown primary,
outlined secondary. - Cards with radius 20-28px, soft warm shadows     (0 20px 50px
rgba(184,101,10,0.15)). - Hexagon/honeycomb shapes used as decorative patterns, image masks,
and icon frames. - Subtle grain/noise texture overlay for an organic, premium look. - Lots of
white space and an 8px spacing system; max content    width 1280px.--------------------------------
------------------------------------4. NAVBAR (sticky, every link scrolls to its section)----------
----------------------------------------------------------Logo (hexagon bee icon + "HONEY LAB") |
Home | About | Products | Process | Benefits | Gallery | Reviews | Recipes | Contact | [Search
icon] [Cart icon with item-count badge] [Sign Up pill button] Behavior: - Transparent on the hero;
after 80px of scroll it becomes a frosted     glass cream bar (backdrop-filter: blur(14px)) with a
soft shadow     and a smaller height (smooth transition). - Hides on scroll down and reappears on
scroll up. - Active link highlight changes automatically based on the current       section
(ScrollTrigger / IntersectionObserver), using an animated      golden underline that slides between
links. - Hover: the underline grows from the center and the text color       changes to amber. -
"Products" has a mega-dropdown (Raw Honey, Manuka Honey, Honeycomb,      Gift Boxes, Beeswax
Products), each with a small image, fading and     sliding down. - Scroll progress bar (golden,
3px) at the very top. - Mobile: hamburger -> full-screen cream overlay menu with staggered         link
reveal animation and a honeycomb background pattern.-----------------------------------------------
---------------------5. PAGE SECTIONS (one section for EVERY navbar item)--------------------------
------------------------------------------0) PRELOADER    - A honey drop fills a hexagon from bottom
to top (0-100%), then the      hexagon splits open to reveal the hero. Max ~1.8s. 1) HOME / HERO
(#home)    - Left: script tagline "Daily dose of sweetness", title "HONEY LAB",      a 2-line
description, "Shop Now" + "Learn More" buttons, and      trust badges (100% Raw, Organic Certified,
No Added Sugar).    - Right: a 3D-looking honey jar, a honey dipper, and a realistic bee       that
floats/hovers (a gentle up-down sine loop with flapping      wings).    - Honeycomb shapes in the
corners with slow parallax.    - Honey drip SVG along the bottom edge that "drips" on load.      -
Mouse-move parallax: the bee, jar, and hexagons move at different       depths following the cursor.
- Intro animation: the title splits into letters and rises with a       stagger; the jar scales in;
the bee flies in along a curved path.    - "Scroll down" indicator with a small bouncing bee. 2)
PREMIUM SERVICES / ABOUT (#about)     - Heading "Premium Services" + brand story (family beekeepers
since      19XX, ethical beekeeping, sustainable hives).   - 4 service cards in a row: Raw
Harvesting, Lab Tested Purity,      Eco Packaging, Fast Delivery. Each has a hexagon icon.     -
Animated counters: 50,000+ Happy Customers, 120+ Hives,      25+ Years Experience, 15+ Honey
Varieties.    - A split image + text layout with an image reveal (clip-path wipe). 3) FLOWER
POLLINATING (cinematic scroll scene, between About & Products)     - Pinned full-screen section: the
meadow image zooms slowly from      1.15 to 1.0 scale, the bee flies across the screen along a
motion path (GSAP MotionPathPlugin) and lands on the flower.     - Text "Flower Pollinating" + a
short line about how bees make honey,      with a "Learn More" button; the text fades and slides in.
- Floating pollen particles (canvas or small divs) drifting upward. 4) PRODUCTS (#products) -
"Premium Honey"    - Section intro: the bee lands on a jar lid, and honey drops fall      (looped
CSS/SVG animation).    - Filter tabs: All | Raw Honey | Manuka | Flavored | Honeycomb |       Gift
Sets (animated filtering with layout transition).    - 8 product cards: image, name, size (250g /
500g / 1kg selector),      rating stars, price, an "Add to Cart" button, and a wishlist heart.      -
Card hover: lifts by 10px, the shadow gets warmer, the jar image       tilts in 3D (tilt follows the
mouse), a golden glow appears behind      the jar, and the "Add to Cart" button slides up from the
bottom.    - Add to Cart: a small jar flies to the cart icon, the badge count      bounces, and a
slide-in cart drawer from the right (items, qty      +/-, subtotal, Checkout button) opens.      -
"Best Seller" and "New" ribbons in a hexagon badge. 5) PROCESS (#process) - "From Hive to Jar"          -
Horizontal scroll section (pinned; vertical scroll moves the       cards sideways): 1. Healthy Hives
-> 2. Nectar Collection ->      3. Careful Harvest -> 4. Cold Extraction -> 5. Lab Testing ->         6.
Bottled with Love.    - A golden honey line "draws" itself (SVG stroke-dashoffset) and       connects
the steps as you scroll; the bee follows the line. 6) BENEFITS (#benefits) - "Why Our Honey?"         -
Center: a large honey jar or honeycomb. Around it: 6 benefit       points in hexagon cards (Boosts
Immunity, Natural Energy,      Antioxidant Rich, Soothes Throat, Skin Care, Gut Health).     - The
cards pop in one by one with a stagger + scale + fade.    - Comparison table: "Honey Lab vs Regular
Supermarket Honey"      (with check/cross marks). 7) GALLERY (#gallery)     - Masonry or honeycomb-
grid gallery (bees, hives, farms, jars,      flowers, beekeepers).    - Hover: the image zooms 1.08,
a warm overlay fades in, and a      caption slides up.   - Click: a lightbox with smooth zoom,
prev/next, and keyboard      support.   - Optional: an infinite marquee strip of images moving
slowly. 8) REVIEWS (#reviews) - "Sweet Words from Customers"      - Testimonial slider (Swiper) with
autoplay, drag, avatar, name,      city, 5 stars, and the review text.    - Background: a soft cream
with slow-moving hexagons.    - Overall rating badge: 4.9/5 from 2,000+ reviews.    - Infinite logo
marquee: "As featured in" + 5 brand/press logos. 9) RECIPES / BLOG (#recipes)      - 3 cards: Honey
Lemon Tea, Honey Glazed Salmon, Honey Oat Cookies      (image, category tag, read time, title,
excerpt, "Read More").    - Hover: the image zooms, the title underline animates, and the arrow
moves right. 10) OFFER / NEWSLETTER BANNER    - A full-width golden gradient banner: "Get 15% Off
Your First Jar"      + email input + "Subscribe" button; a honey drip shape on top.    - Success
state: confetti of small hexagons/bees. 11) CONTACT (#contact)      - Left: contact info (address,
phone, email, working hours) and      social icons (hover: fills with gold, small rotate).     -
Right: a form (Name, Email, Phone, Subject, Message) with floating       labels, a golden focus ring,
validation, and a loading -> success      animation on submit.    - An embedded map (Google Maps
iframe) with rounded corners and a      warm filter.   - FAQ accordion (5 questions: Is it raw?
Shelf life? Shipping?      Crystallization? Returns?) with smooth height animation. 12) FOOTER      -
Dark brown (#2B1A0E) background with a subtle honeycomb pattern and       a honey drip edge at the
top.    - Columns: brand + short text + socials | Quick Links (all navbar      items) | Products |
Customer Care | Newsletter mini form.    - Bottom bar: copyright 2026 HONEY LAB, Privacy, Terms, and
payment      icons.- A "Back to top" button: a hexagon with a bee that flies up on click.-----------
---------------------------------------------------------6. SCROLL ANIMATIONS & SMOOTH TRANSITIONS
(very important)---------------------------------------------------------------------- Smooth
scrolling with Lenis integrated with GSAP ScrollTrigger (lenis.on('scroll',
ScrollTrigger.update)).- Every section heading: a text reveal (split by words/lines, each rising
from a mask with a 0.08s stagger, ease "power4.out").- Paragraphs and buttons: fade up (y: 40 -> 0,
opacity 0 -> 1).- Images: clip-path reveal (inset(100% 0 0 0) -> inset(0)) + a scale of 1.2 -> 1.-
Parallax layers on the hero, pollinating, and product intro sections (data-speed attributes:
background 0.8, middle 1, foreground 1.2).- Pinned cinematic scenes (Flower Pollinating, Process
horizontal scroll).- Section-to-section transitions: background color blends smoothly (honey yellow
-> cream -> meadow -> golden), never a hard cut.- A flying bee "guide" that follows the scroll
along an SVG path down the page and appears in key sections.- Honey drip dividers between sections
that animate when they enter the viewport.- Number counters animate from 0 when visible.- Use ease
curves: "power3.out", "expo.out", and cubic-bezier(0.22, 1, 0.36, 1). Durations: 0.6-1.2s. Nothing
jumpy or too fast.- Animate only transform and opacity (GPU friendly), use will-change carefully,
and keep everything at 60fps.- Respect prefers-reduced-motion (turn off parallax/pin, keep simple
fades).--------------------------------------------------------------------7. HOVER EFFECTS &
MICRO-INTERACTIONS---------------------------------------------------------------------- Custom
cursor: a small golden dot + a larger ring that follows with a delay; it grows and shows "View" on
images, and "Shop" on products; a tiny honey-drop trail (desktop only).- Magnetic buttons: buttons
gently pull toward the cursor.- Buttons: a golden fill sweeps in from the left, text color
switches, and the arrow icon slides right; on press, scale 0.96.- Cards: 3D tilt (max 8deg), lift,
a warm glow, and an image zoom.- Nav links: an animated underline from the center.- Icons: a small
rotate/bounce. Social icons: gold fill.- Hexagon decorations: a slow rotation on hover.- Wings of
the bee flap faster when hovered.- Every interactive element has visible :focus-visible states.----
----------------------------------------------------------------8. IMAGES & ASSETS-----------------
----------------------------------------------------- Use high-quality, warm, golden-hour
photography (Unsplash/Pexels: "honey jar", "honey bee flower", "honeycomb", "beekeeper", "honey
dipper") or AI-generated realistic images matching the reference.- Transparent PNG/WebP for the
bee, jar, and dipper in the hero so they can float and use parallax.- Inline SVG for the honeycomb
pattern, honey drips, hexagon icons, and the bee path.- Use WebP/AVIF, loading="lazy", fixed
width/height (no layout shift), and descriptive alt text.------------------------------------------
--------------------------9. RESPONSIVE DESIGN-----------------------------------------------------
----------------- Mobile-first breakpoints: 360, 480, 768, 1024, 1280, 1536+.- Mobile: the hero
stacks (image on top, text below); the horizontal Process scroll becomes vertical cards; product
grid 1-2 columns; disable the custom cursor and heavy parallax; keep smooth fade-ins.- Touch-
friendly targets (min 44px).- Test on iPhone, Android, iPad, laptop, and large desktop.------------
--------------------------------------------------------10. ACCESSIBILITY, SEO & PERFORMANCE-------
--------------------------------------------------------------- Semantic HTML5 (header, nav, main,
section, article, footer), one H1, and a logical heading order.- WCAG AA contrast (use dark brown
text on yellow, never white on light yellow).- Keyboard navigation for the menu, dropdown, slider,
lightbox, cart, and accordion; aria-labels on icon buttons.- Meta title/description, Open Graph
tags, favicon (hexagon bee), and Product schema (JSON-LD).- Lazy-load below-the-fold assets,
preload hero images and fonts, and defer scripts.--------------------------------------------------
------------------11. CONTENT TONE-----------------------------------------------------------------
----- Warm, natural, premium, and trustworthy. Short, elegant sentences.- Example hero text:
"Nature's purest gold, harvested with care from wildflower meadows and delivered straight from our
hives to your table."- Use realistic placeholder content everywhere (no "lorem ipsum").------------
--------------------------------------------------------12. DELIVERABLES---------------------------
------------------------------------------- Full working source code with a clear folder structure:
/components (Navbar, Hero, About, Pollinating, Products, Process, Benefits, Gallery, Reviews,
Recipes, Newsletter, Contact, Footer, CartDrawer, Preloader, Cursor), /assets, /styles, /hooks or
/utils (animation helpers).- All navbar links work and scroll smoothly to their sections.- A
working cart (add/remove/update qty, saved in localStorage).- A README with setup steps (npm
install, npm run dev, build, deploy to Vercel/Netlify).- Give me the complete code for every file;
do not skip anything or write "add the rest here". FINAL QUALITY CHECK Before you finish, review
the website like an Awwwards judge: Is every animation smooth and purposeful? Is every hover effect
polished? Does each section transition beautifully into the next? Does it look premium on both
mobile and desktop? If anything feels average, improve it until the whole website feels luxurious,
golden, and alive. =====================================================================
```

## Definition of Done
- [x] `npm run build` passes with no errors
- [x] All 12 sections + preloader + navbar present; every nav link scrolls to its section
- [x] 3D honey bee (from the GLB) rendered in the hero, optimized for web
- [x] Working cart (add/remove/qty, localStorage) + cart drawer
- [x] Responsive (mobile/tablet/desktop) + prefers-reduced-motion
- [x] Screenshots in output/preview/
- [x] README explains install/dev/build/deploy

## Plan
- [x] Step 0: Repo setup, scripts, plan
- [x] Step 1: Scaffold Vite + React + Tailwind + GSAP + Lenis + three; optimize GLB → public/models/bee.glb
- [x] Step 2: Images (Wikimedia Commons, webp) into public/images + CREDITS.md; src/data/content.js + index.html (SEO/JSON-LD) written
- [x] Step 3: Core: styles/design tokens, Lenis+ScrollTrigger hook, Preloader, Cursor, Navbar (+mega dropdown, mobile menu, progress bar)
- [x] Step 4: Hero (3D bee canvas + jar + parallax + drip) and About (cards, counters, reveal)
- [x] Step 5: Pollinating (pinned, motion path, pollen), Products (filters, cards, tilt, cart, drawer)
- [x] Step 6: Process (horizontal pin + SVG line), Benefits (+table), Gallery (+lightbox, marquee)
- [x] Step 7: Reviews (Swiper), Recipes, Newsletter (confetti), Contact (form, map, FAQ), Footer, back-to-top, SEO/JSON-LD
- [x] Step 8: Build, test, screenshots, README, final QA
- [x] Step 14: Stripe hardening — key validation, /api/stripe/health, signed /api/stripe/webhook, UI fallback (session #35 lost, redone #36)
- [x] Step 13: Orders database (session #33/#34)
  - [x] 13.1 api/_lib/orders.js + wire into payment endpoints (commit 34b3c11)
  - [x] 13.2 /api/orders/status + /api/orders/list, E2E test, docs
- [x] Step 12: Payments (user request session #31: "complete payment task, SSLCommerz and Stripe, and check it works")
  - [x] 12.1 Vercel serverless functions in /api (server-side price calc from src/data/content.js, Stripe Checkout Session, SSLCommerz init/success/fail/cancel/ipn with validation API)
  - [x] 12.2 Vite dev middleware so /api works on `npm run dev`
  - [x] 12.3 Checkout modal (customer form + choose Stripe / SSLCommerz) replacing alert() in CartDrawer.jsx; payment result banner (?payment=success|fail|cancel) + clear cart
  - [x] 12.4 .env.example, README payment section, test with SSLCommerz public sandbox (testbox/qwerty) + Stripe mock
- [x] Step 10: Bee upgrades (user request session #23)
  - [x] 10.1 Guide bee bigger (46px -> 88px -> 120px in session #25; BeeGuide x range w-130)
  - [x] 10.2 Hero 3D bee wing flap (GLB has no wing bones → onBeforeCompile vertex rotation of wing vertices)
  - [x] 10.3 Hero bee orbits the jar (elliptical path, passes in front/behind via scale+z-index)
  - [x] 10.4 Build + screenshot verify
- [x] Step 9: Performance pass (user request session #19)
  - [x] 9.1 Remove 3 MB GLB <link rel=preload>; load bee only after window load/idle; DPR cap
  - [x] 9.2 Re-optimize GLB (fewer tris, 512px textures) → 1.62 MB
  - [x] 9.3 Non-blocking Google Fonts; shorter preloader
  - [x] 9.4 Static grain (no full-screen animated repaint), drop extra backdrop-filters
  - [x] 9.5 Recompress/resize images; lazy+async decode on all below-fold imgs
  - [x] 9.6 Vendor chunk split; lazy Swiper; build + measure (session #22)

## Done so far (details)
- Step 0: created .gitignore, agent for save/* files and scripts.

## Problems / Notes
- Session #20: rebase conflict on public/images/*.webp because previous session's autopush (other computer) pushed 7ba0368 after it was stopped. Resolved by keeping origin's (smaller) images. If old autopush keeps pushing, pull before working.
- Many sessions were stopped by usage policy; keep tool outputs short.
- Closed cart drawer sits off-canvas (translateX) — reported as 'wide' by rmcheck but no page overflow (scrollWidth == clientWidth).

## Environment setup (run these on a fresh computer)
cd project && npm install
npm run dev      # dev server
npm run build    # production build

## External actions (not in code)
- User provided REPO_URL + GitHub token in chat (token stored only in ~/.git-credentials).

## Session History
- Session #36: resumed after session #35 (Stripe improvements) was stopped by usage policy without pushing; redid Step 14 with local mocks only, tested, pushed.
- Session #34: resumed at 13.1 (session #33 was stopped by usage policy after committing 34b3c11). Tested orders store E2E, updated README/notes. Step 13 done.
- Session #33: resumed after 12.4 (session #32 stopped during 'verify & clean up'). Verified: clean tree, build passes, no secrets tracked, API smoke test OK. Nothing left except optional items in NEXT ACTION.
- Session #32: resumed at 12.4; payments tested (Stripe mock, SSLCommerz sandbox, browser E2E), README updated. Step 12 done.
- Session #31: resumed after 11.1. User (chat, Bangla): finish payment with SSLCommerz + Stripe and check it works. Started Step 12.
- Session #28: resumed at 10.4. User (chat) repeated: guide bee bigger -> 380px; hero bee flap wings + orbit jar -> stronger orbit + flap.
- Session #27: resumed at 10.4 (session #26 stopped by usage policy during screenshots). User (chat) repeated: guide bee bigger -> 300px; hero bee wing flap + orbit jar -> verify/strengthen.
- Session #26: resumed at 10.4 (session #25 stopped by usage policy during screenshot check). User (chat): guide bee bigger again -> 220px; hero bee flap wings + orbit jar (already coded) -> verify. Hero bee 46% -> 56%.
- Session #25: resumed at 10.2. User repeated (chat): guide bee a bit bigger again -> 88px to 120px (BeeGuide x range w-130); hero bee wing flap + orbit around jar.
- Session #24: resumed at 10.1 (session #23 stopped by usage policy while writing BeeCanvas wing flap + orbit; nothing pushed). 10.1 done.
- Session #23: resumed after DONE. New user request (chat): (a) make the scroll-following guide bee (src/components/BeeGuide.jsx, .bee-guide CSS) bigger; (b) hero 3D bee must flap its wings and fly in orbit around the honey jar. Plan: Step 10 (10.1 bigger guide bee, 10.2 wing flap via vertex shader on GLB, 10.3 orbit path around jar, 10.4 build+verify).
- Session #22: resumed at 9.6; 9.6 done, Step 9 DONE. User repeated: site too slow, make all pages load faster.
- Session #21: resumed at 9.2 (GLB re-optimize). Previous session stopped by usage policy while inspecting model size.
- Session #20: resumed at 9.5 (9.1,9.3,9.4 verified done).
- Session #19: user said site is too slow; started Step 9 performance pass.
- Session #1: started 2026-12-02, new task. Step 0 done; stopped during npm install (nothing pushed after step 0).
- Session #2: started 2026-12-02 21:35, resuming at Step 1. Step 1 done; stopped (usage policy) while generating AI photos in Step 2.
- Session #3: started 2026-12-02 21:40, resuming at Step 2. Decided NOT to use AI image generation (see DECISIONS #4). Step 2 done; stopped by usage policy while writing stylesheet (not pushed).
- Session #4: started 2026-12-02 21:45, resuming at Step 3. Wrote index.css, main.jsx, anim.js, CartContext, Decor.jsx; stopped (usage policy).
- Session #5: started 2026-12-02 22:30, resuming at Step 3 (App.jsx + components). Stopped (usage policy) before writing components.
- Session #6: started 2026-12-02 22:35, resuming at Step 3 (App.jsx + components).
- Session #7: started 2026-12-02 22:40, resuming at Step 3 (App.jsx + components). Session #6 work on App/Preloader/Cursor was never pushed (lost).
- Session #8: started 2026-12-02 22:45, resuming at Step 3 (remaining components). Autopush loop NOT started (see DECISIONS #5); manual pushes only.
- Session #9: started 2026-12-02 22:50, resuming at Step 3 (remaining components). Strategy: write ONE component per tool call + push, to avoid long outputs.
- Session #10: started 2026-12-02 23:15, resuming at Benefits/Gallery (sessions #9 pushed Navbar..Process).
- Session #11: started 2026-12-02 23:28, resuming at Step 8 (build passes).
- Session #12: started 2026-12-02 23:32, resuming at Step 8 (after runtime check; #11 was fixing bee size + cart drawer shadow, not pushed).
- Session #13: started 2026-12-02 23:35, resuming at Step 8.3 (fix 8.2 was pushed by #12).
- Session #14: started 2026-12-02 23:40, resuming at Step 8.3 (#13 found desktop hero missing bee; checking BeeCanvas).
- Session #15: started 2026-12-02 23:45, resuming at Step 8.3 (desktop hero bee check; BeeCanvas.jsx).
- Session #16: started 2026-12-02 23:50, resuming at Step 8.3 (desktop hero bee check). Strategy: verify via DOM/canvas pixel checks, avoid viewing screenshots.
- Session #17: started 2026-12-02 23:50, resuming at 8.3 (#16 verified bee canvas via pixel count; was rerunning cart check in scripts/domcheck.mjs).
- Session #18: started 2026-12-02 23:55, resuming at 8.5 (final domcheck + reduced-motion/mobile QA).

## How to use the result
- `npm install && npm run dev` (dev) / `npm run build` → dist/ (deploy dist/ to Vercel/Netlify). See README.md.
- Session #18: final QA done, Overall = DONE.
- Session #29: user (Bangla) asked: make it responsive, mobile bee too big (screenshot on contact section). Fixed guide bee visibility on mobile + small-screen polish. Build passes.
