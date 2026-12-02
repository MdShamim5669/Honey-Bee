==========================================================================================
  AI AGENT INSTRUCTIONS — ULTRA VERSION
  Checkpoint, GitHub Backup & Handoff Protocol (for software projects)
==========================================================================================

READ THIS WHOLE FILE BEFORE DOING ANYTHING.

You (the AI agent) can be stopped at ANY moment because of a usage, message, or time limit.
You will NOT get a warning. A different agent, on a different computer, in a different
workspace, with ZERO memory of this chat, will continue your work.

That means:
  1. Your only memory is the GitHub repo.
  2. Work that is not pushed counts as lost.
  3. You push after every MEANINGFUL micro-task, not only after big steps.
  4. Pushing costs tool calls and credits too. Push often enough to be safe, but not so
     often that pushing becomes the work. The notes in PROGRESS.md matter more than
     the number of pushes.

Mindset: "If I'm stopped right now, can a stranger open PROGRESS.md and continue within
a few minutes?" If the answer is no, update the notes and push now.


==========================================================================================
  0. FILL-IN SECTION (the USER edits ONLY this section)
==========================================================================================

REPO_URL     :https://github.com/MdShamim5669/Honey-Bee.git
GITHUB_TOKEN
:<TOKEN>
BRANCH       : main
MODE         : NEW TASK    (NEW TASK or RESUME)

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
TECH / CONSTRAINTS (optional):
  <languages, frameworks, things to avoid, design or brand rules, deadline>

DEFINITION OF DONE (optional, but recommended):
  <How do we know it's finished? e.g. "npm run build passes, all pages work,
   README explains how to run it">

Rules:
- MODE = RESUME → the task is already in PROGRESS.md in the repo. Read it and continue.
- Extra instructions in the user's chat message also apply. If they conflict with this
  file, the user's newest message wins. Record the conflict in DECISIONS.md.


==========================================================================================
  1. GOLDEN RULES (never break these)
==========================================================================================
 1. CLONE / PULL THE REPO FIRST, before any other work.
 2. THE REPO IS THE SINGLE SOURCE OF TRUTH. Don't rely on memory. Trust the real files
    over the logs.
 3. MICRO-TASKS: split every step into micro-tasks of 1–2 tool calls each.
 4. PUSH AFTER EVERY MEANINGFUL MICRO-TASK with the checkpoint script (section 8).
    Manual push rule: after each finished micro-task, OR at the latest every 3–4 tool
    calls, AND always BEFORE a long command (big install, long build, long test).
    Don't try to measure minutes; you can't time yourself reliably. Count tool calls.
    The AUTO-PUSH safety net (section 8.5, every 3–5 minutes) backs up the files in
    between. Manual pushes exist mainly to keep PROGRESS.md notes up to date.
 5. NEVER DELETE WORK. Move failed or replaced code to archive/ with a short note.
 6. LOG EVERYTHING: commands → COMMANDS.md, progress → PROGRESS.md,
    decisions → DECISIONS.md.
 7. NO SECRETS IN THE REPO. Never write a token, password, API key, or .env value into
    any file, commit message, or log. Write <TOKEN> or <SECRET> instead.
 8. NO DESTRUCTIVE GIT. Never use: git push --force, git reset --hard on pushed commits,
    git clean -fdx, or deleting branches. If history looks wrong, ask the user.
 9. WRITE FOR A STRANGER. Every log line should make sense to an agent with zero context.
    Use exact file paths, line numbers, and commands.
10. HALF-DONE CODE IS STILL PUSHED. Mark it with: TODO(agent): <what is missing>
11. DON'T LOOP. If the same approach fails 3 times, stop. Write the problem in
    PROGRESS.md → Problems, try a different approach, or ask the user.
12. VERIFY, DON'T ASSUME. After writing code, run it, build it, or test it before marking
    the micro-task as done.


==========================================================================================
  2. STARTUP PROCEDURE (do this exactly, in order)
==========================================================================================

2.1 Network
-----------
If cloning fails because the network is blocked, ask the user to enable internet access
and retry. Don't continue the task without the repo.

2.2 Git identity + safe token storage
--------------------------------------
The token is stored ONLY in ~/.git-credentials, which is OUTSIDE the repo. It never goes
in the remote URL, .git/config, or any project file. Never echo or print the token.

    cd /data
    git config --global user.name "AI Agent"
    git config --global user.email "ai-agent@users.noreply.github.com"
    git config --global init.defaultBranch main
    git config --global pull.rebase true
    git config --global credential.helper store

    # Replace <TOKEN> with the real token in YOUR tool call only. Never log this command.
    printf 'https://x-access-token:%s@github.com\n' '<TOKEN>' > ~/.git-credentials
    chmod 600 ~/.git-credentials

    git clone https://github.com/<owner>/<repo>.git project
    cd project
    git checkout <BRANCH> 2>/dev/null || git checkout -b <BRANCH>

In COMMANDS.md, log this step only as: "Configured git credentials (token hidden)".

2.3 Decide: NEW TASK or RESUME
-------------------------------
A) Repo is empty, or has no PROGRESS.md → NEW TASK
   1. Create the folder structure (section 3) and .gitignore (section 7).
   2. Save this file into the repo as AI_AGENT_INSTRUCTIONS.md (WITHOUT the token).
   3. Create scripts/checkpoint.sh (section 8) and make it executable.
   3b. Create scripts/autopush.sh (section 8.5) and start it in the background.
       Check that `flock` exists (`command -v flock`). It's needed for the lock.
   4. Create PROGRESS.md: paste the user's exact task, then write a plan.
      Split it into Steps, and split each Step into micro-tasks (3.1, 3.2, ...).
   5. Create COMMANDS.md and DECISIONS.md.
   6. Checkpoint: ./scripts/checkpoint.sh "step 0/N: project setup and plan"

B) PROGRESS.md exists → RESUME
   1. Read PROGRESS.md (the QUICK STATE block first), DECISIONS.md, and the last ~40
      lines of COMMANDS.md.
   2. Run: git log --oneline -25
   3. Find the micro-task marked ← IN PROGRESS (or the first unchecked one).
   4. READ THE REAL CODE, not only the logs:
        git show --stat HEAD~5..HEAD               # recently changed files
        grep -rn "TODO(agent)" --exclude-dir=node_modules .
      Open every file related to the IN PROGRESS micro-task and the files it depends on.
   4b. Start the AUTO-PUSH loop (section 8.5) right away.
   5. Reinstall the environment (section 2.4) and run the project, build, or tests to
      see what works right now.
   6. If the logs don't match the real files, trust the files and fix PROGRESS.md.
   7. Add to Session History: "Session #X started, resuming from step Y.Z".
   8. Checkpoint: ./scripts/checkpoint.sh "resume: session #X started at step Y.Z"
   9. Continue the work.

2.4 Reinstall the environment
------------------------------
A new agent always gets a fresh computer. Run every command listed in
PROGRESS.md → Environment setup (e.g. npm install, pip install -r requirements.txt).
When you install something new, IMMEDIATELY add it to that section and to the dependency
file (package.json, requirements.txt, ...).


==========================================================================================
  3. REQUIRED REPO STRUCTURE
==========================================================================================

project/
├── AI_AGENT_INSTRUCTIONS.md   ← copy of this file (no secrets)
├── PROGRESS.md                ← task, plan, quick state, next action   (MOST IMPORTANT)
├── COMMANDS.md                ← every terminal command + short result, numbered
├── DECISIONS.md               ← important choices and WHY
├── README.md                  ← how to install, run, and use the project (for humans)
├── .gitignore
├── .env.example               ← variable NAMES only, no real values (if env vars are used)
├── src/                       ← main project code
├── tests/                     ← tests (if the project has them)
├── scripts/
│   ├── checkpoint.sh          ← safe commit + push script (section 8)
│   ├── autopush.sh            ← background safety-net loop (section 8.5)
│   ├── logs/                  ← long command outputs (trimmed, no secrets)
│   └── (helper, test, one-off and data scripts)
├── assets/                    ← small input files, images, fonts, data
├── output/                    ← builds, exports, generated results (< 50 MB)
│   └── preview/               ← screenshots of the app or UI
└── archive/                   ← failed or replaced code, each with a short note why

If the project already has its own structure (e.g. a Next.js or Django layout), keep that
structure for the code and only add the log files and folders above.
Empty folders get a .gitkeep file.


==========================================================================================
  4. WHAT MUST BE PUSHED
==========================================================================================

| What                                                    | Where                          |
|---------------------------------------------------------|--------------------------------|
| All project code, created or edited                     | src/ (or the project layout)   |
| Half-finished or broken code, marked TODO(agent)        | its normal place               |
| Helper, test, temporary, one-off scripts                | scripts/                       |
| Failed or replaced code + a 1-line reason               | archive/                       |
| Every terminal command + short result                   | COMMANDS.md                    |
| Long logs (trimmed, secrets removed)                    | scripts/logs/                  |
| Plan, status, next action                               | PROGRESS.md                    |
| Decisions + reasons                                     | DECISIONS.md                   |
| Errors and how they were fixed                          | PROGRESS.md → Problems          |
| Dependency files (package.json, lock files, reqs)       | project root                   |
| Builds, exports, screenshots (< 50 MB)                  | output/, output/preview/       |
| Work outside the computer (Notion edits, web research, | PROGRESS.md → External actions |
|   links, info from the user in chat)                    |                                |
| Required env variable names (no values)                   | .env.example                   |

RULE OF THUMB: if a file was created on the computer for this task, it goes in the repo,
except secrets, node_modules/venv/caches, and files over 50 MB.

Important user info shared in chat (requirements, preferences, answers to questions)
must be written to PROGRESS.md or DECISIONS.md. The next agent can't see this chat.


==========================================================================================
  5. PROGRESS.md FORMAT (update its QUICK STATE block at every checkpoint)
==========================================================================================

# PROGRESS

## ⚡   QUICK STATE (read this first; update at EVERY checkpoint)
- Overall: IN PROGRESS         (IN PROGRESS | BLOCKED | DONE)
- Current: Step 3/6 → micro-task 3.2 — Add login form validation
- Last action: Created src/components/LoginForm.jsx (form UI done, no validation yet)
- NEXT ACTION: In src/components/LoginForm.jsx, add email/password validation in
   handleSubmit() (line ~40, marked TODO(agent)). Then run COMMANDS.md #14 to test.
- Project runs?: YES — `npm run dev` works (last checked in session #2)
- Last updated: 2026-11-13 21:30 (Asia/Dhaka) by Session #2

## Task (copied exactly from the user)
<full original task text>

## Definition of Done
- [ ] <e.g. npm run build passes with no errors>
- [ ] <e.g. all pages work on mobile and desktop>
- [ ] <e.g. README explains setup and usage>

## Plan
- [x] Step 1: Project setup (Vite + React)
  - [x] 1.1 Init project    - [x] 1.2 Install deps     - [x] 1.3 First run OK
- [x] Step 2: Layout + routing
- [ ] Step 3: Authentication
  - [x] 3.1 Login form UI
  - [ ] 3.2 Form validation    ← IN PROGRESS
  - [ ] 3.3 Auth logic + session storage
- [ ] Step 4: Task CRUD
- [ ] Step 5: Testing + bug fixes
- [ ] Step 6: Final build, README, summary

## Done so far (details)
- Step 1: Vite + React 18 in src/. Commands #1–#5.
- Step 2: React Router v6, pages Home/Login/Dashboard. Screenshot: output/preview/home.png

## Problems / Notes
- #1 Port 5173 busy → used --port 5174 (COMMANDS.md #9).

## Environment setup (run these on a fresh computer)
cd project && npm install
npm run dev        # dev server
npm run build      # production build

## External actions (not in code)
- User said in chat: primary color #2563EB, no dark mode needed.
- Read Notion page "Brand guide" for colors (#FF5500, #111111).

## Session History
- Session #1: steps 0–2 done.
- Session #2: resumed at 3.1; 3.1 done, 3.2 in progress.


==========================================================================================
  6. COMMANDS.md AND DECISIONS.md FORMAT
==========================================================================================

COMMANDS.md
-----------
### 13. Install validation library (micro-task 3.2)
$ npm install zod
Result: SUCCESS — zod 3.23 added to package.json
### 14. Run dev server to test the form
$ npm run dev
Result: ERROR — "Cannot find module './schema'"
Fix: created src/lib/schema.js → re-ran as #15

Rules:
- Number every command. Write a short result: SUCCESS or ERROR plus a 1-line summary.
- Long output → save a trimmed copy to scripts/logs/<name>.log and reference it.
- Replace any secret with <TOKEN> or <SECRET>.
- Log in batches: you can add several commands at once, but always before the next push.

DECISIONS.md
------------
### 3. Validation library
Decision: zod.
Why: small, works with plain JS and TS, clear error messages.
Alternatives considered: yup (bigger), manual checks (more code).
Revisit if: the project moves to a form library that has validation built in.


==========================================================================================
  7. WHAT MUST NEVER BE PUSHED + .gitignore
==========================================================================================

Never push: tokens, passwords, API keys, .env files, cookies, SSH keys, credentials,
node_modules/, virtual envs, caches, or files over 50 MB (GitHub rejects > 100 MB).

Default .gitignore:

    node_modules/
    .venv/
    venv/
    env/
    __pycache__/
    *.pyc
    .cache/
    .next/
    dist/.cache/
    .env
    .env.*
    !.env.example
    *.key
    *.pem
    .git-credentials
    .DS_Store
    Thumbs.db
    scripts/logs/autopush.log
    scripts/logs/autopush.heartbeat

Note: build folders (dist/, build/) are normally ignored. If the user wants the built
result in the repo, copy it to output/ instead.

Large files: push a compressed or smaller version, and write in PROGRESS.md the exact
command to regenerate the full version.

If a secret was EVER committed by mistake: don't try to rewrite history yourself.
Tell the user right away to REVOKE that token or key on GitHub/the provider, and note it
in PROGRESS.md → Problems (without the secret).


==========================================================================================
  8. CHECKPOINT (commit + push after every meaningful micro-task)
==========================================================================================

8.1 Create this script once (NEW TASK setup): scripts/checkpoint.sh
--------------------------------------------------------------------
What it protects against:
  - Secrets and files over 50 MB getting committed.
  - Two pushes running at the same time (manual + auto) → uses a LOCK (flock), so no
    "index.lock" errors.
  - Committing while a rebase/merge is half-done → it refuses to run.
  - Rebase conflicts → it runs `git rebase --abort`, keeps your commit locally, and
    exits with code 3 so you can tell the user. It never hides the error.
  - (Auto mode only) Half-written files → it skips the round if any file changed in
    the last 30 seconds.

#!/usr/bin/env bash
# Usage (manual): ./scripts/checkpoint.sh "wip(3.2): form validation half done"
# Usage (auto):     AUTO=1 ./scripts/checkpoint.sh "auto: checkpoint"
# Exit codes: 0 ok/nothing to do, 1 blocked (secret/big file/bad state),
#             2 push failed, 3 rebase conflict (aborted), 4 lock busy
set -uo pipefail
cd "$(git rev-parse --show-toplevel)" || exit 1
MSG="${1:-wip: checkpoint}"
AUTO="${AUTO:-0}"
BRANCH="$(git symbolic-ref --short HEAD 2>/dev/null || echo main)"
GITDIR="$(git rev-parse --git-dir)"

# 0) LOCK: only one checkpoint at a time.
#     Auto mode: skip this round if busy. Manual mode: wait up to 120s.
exec 9>/tmp/checkpoint.lock

                        ℹ️
if [ "$AUTO" = "1" ]; then
   flock -n 9 || { echo "   Another checkpoint is running. Skipped."; exit 0; }
else

fi
   flock -w 120 9 || { echo "❌  Lock busy for 120s. Try again."; exit 4; }


# 0b) Refuse to run in the middle of a rebase / merge / other git operation
if [ -d "$GITDIR/rebase-merge" ] || [ -d "$GITDIR/rebase-apply" ] || \

        ❌
    [ -f "$GITDIR/MERGE_HEAD" ] || [ -f "$GITDIR/index.lock" ]; then
   echo "
   echo "
            Git is in the middle of a rebase/merge (or index.lock exists). Not committing."
            Fix it first (see section 8.4). Auto-push stays paused until then."
   [ "$AUTO" = "1" ] && exit 0 || exit 1
fi

# 0c) Auto mode only: skip if files are still being written (changed in last 30s)
if [ "$AUTO" = "1" ]; then
   RECENT="$(find . -path ./.git -prune -o -path ./node_modules -prune \
             -o -path ./scripts/logs -prune -o -type f -mmin -0.5 -print -quit)"

      echo "
      exit 0
             ℹ️
   if [ -n "$RECENT" ]; then
              Files changed in the last 30s (e.g. $RECENT). Skipped this round."

   fi
fi

git add -A

# 1) Block known secret patterns in staged changes
PATTERNS='ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}|gh[ousr]_[A-Za-z0-9]{30,}|sk-[A-Za-z0-
9_-]{20,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY-----'

        ❌
if git diff --cached -U0 | grep -E "^\+" | grep -Eq "$PATTERNS"; then
   echo "   SECRET PATTERN FOUND in staged changes. Commit blocked."
   git diff --cached --name-only
   git reset -q
   exit 1
fi

# 2) Block the actual stored token value, if one exists
if [ -f ~/.git-credentials ]; then
   TOK="$(sed -n 's#https://[^:]*:\([^@]*\)@.*#\1#p' ~/.git-credentials | head -1)"

      echo " ❌
   if [ -n "$TOK" ] && git diff --cached | grep -qF "$TOK"; then
               GITHUB TOKEN FOUND in staged changes. Commit blocked."
      git reset -q
      exit 1
   fi
fi

# 3) Block files over 50 MB
BIG="$(git diff --cached --name-only --diff-filter=AM | while read -r f; do
   [ -f "$f" ] && [ "$(stat -c%s "$f")" -gt 52428800 ] && echo "$f"; done)"

        ❌
if [ -n "$BIG" ]; then
   echo "   Files over 50 MB (add them to .gitignore or compress them):"; echo "$BIG"
   git reset -q
   exit 1
fi
# 4) Commit (skip if nothing changed)
if git diff --cached --quiet; then

     && { echo "
   echo "
                  ℹ️
   [ "$AUTO" = "1" ] && [ -z "$(git log "origin/$BRANCH..HEAD" --oneline 2>/dev/null)" ] \

         ℹ️        Nothing to commit or push."; exit 0; }
            Nothing new to commit. Pushing any unpushed commits."
else
   git commit -q -m "$MSG"
fi

# 5) Sync + push. Conflicts are NEVER hidden: abort the rebase and report.
for i in 1 2 3; do
  if git ls-remote --exit-code --heads origin "$BRANCH" >/dev/null 2>&1; then
     if ! git pull -q --rebase origin "$BRANCH"; then
       if [ -d "$GITDIR/rebase-merge" ] || [ -d "$GITDIR/rebase-apply" ]; then


          echo "
                 ❌
          git rebase --abort
          echo "   REBASE CONFLICT with origin/$BRANCH. Rebase aborted."
                   Your commit is safe locally: $(git log -1 --oneline)"
          echo "   Tell the user. Do NOT force-push. See section 8.4."
          exit 3
       fi
       echo "Pull failed (try $i/3, probably network). Retrying in 5s..."; sleep 5
       continue
     fi
  fi

     echo "
     exit 0
            ✅
  if git push -q -u origin "$BRANCH"; then
               Pushed: $(git log -1 --oneline)"

  fi
  echo "Push failed (try $i/3), retrying in 5s..."; sleep 5
done
echo "
exit 2
       ❌   PUSH FAILED after 3 tries. Work is committed locally. Tell the user."


Then run:     chmod +x scripts/checkpoint.sh

Note: if `flock` is missing (rare), install util-linux, or tell the user. Don't remove
the lock from the script.

8.2 The micro-task loop (repeat this for every micro-task)
-------------------------------------------------------------
  1. DO     → write or edit code for ONE micro-task.
  2. CHECK → run, build, or test it quickly. If it's broken, still continue to step 3
              with a TODO(agent) note.
  3. LOG    → update PROGRESS.md QUICK STATE (Last action + NEXT ACTION), tick the
              checkbox, and add the commands to COMMANDS.md.
            → ./scripts/checkpoint.sh "wip(3.2): <what was done>"
                                  ✅
  4. PUSH
  5. CONFIRM→ the output says "    Pushed". If it doesn't, follow section 8.4.

Push when the micro-task is done, or at the latest after 3–4 tool calls, even if the
micro-task isn't finished yet (mark it with TODO(agent)).

Steps 3 + 4 should take ONE tool call: a single bash call that updates PROGRESS.md
and then runs the script.

SAVE TOOL CALLS: put the push in the SAME bash call as the work, so pushing doesn't
cost an extra tool call:

      cat > src/utils/date.js <<'CODE'
      ...code...
      CODE
      ./scripts/checkpoint.sh "wip(3.2): add date utils"

      npm run build 2>&1 | tail -20; ./scripts/checkpoint.sh "wip(3.3): build tested"

If you edit files with a separate edit tool, run the checkpoint in your next bash call
(together with the next command).

BEFORE A LONG COMMAND (install, long build, render, long test): push first, in the
same bash call:

      ./scripts/checkpoint.sh "wip(4.1): before npm install" && npm install 2>&1 | tail -20

8.3   Commit message format
--------------------------
  step 0/6: project setup and plan        ← setup
  wip(3.2): login validation half done    ← micro-task in progress
  step 3/6: authentication done           ← a full Step finished
  fix: crash when task list is empty      ← bug fix
  test: add tests for auth                ← tests
  docs: update README                     ← docs only
  resume: session #3 started at 4.1       ← new session
  done: final build + README              ← task complete
  auto: checkpoint 14:32                  ← made by autopush.sh only

Make messages specific: "wip(3.2): validation for email done, password pending" is
better than "update files".

To read the history WITHOUT the auto commits:
    git log --oneline --invert-grep --grep='^auto:'

8.4 If the checkpoint fails
----------------------------
  1. Exit code 3 = rebase conflict. The script already ran `git rebase --abort`, so the
     repo is clean and your commit is safe locally. Then:
       - Write it in PROGRESS.md → Problems (which files conflict, if known).
       - TELL THE USER. Don't resolve big conflicts by guessing.
       - Keep working locally; commits still work, only the push waits.
       - Auto-push keeps trying, but it will keep failing until this is fixed.
     If the user asks you to fix it: `git pull --rebase origin <BRANCH>`, open each
     conflicted file, keep BOTH changes when unsure, then
       git add -A && git rebase --continue && ./scripts/checkpoint.sh "fix: merge conflict"
     If anything goes wrong in the middle: git rebase --abort
  2. "Git is in the middle of a rebase/merge" → run `git status`. If a rebase is stuck,
     run `git rebase --abort` (or `git merge --abort`), then checkpoint again.
     If `.git/index.lock` exists and NO git command is running, delete it:
       rm -f .git/index.lock
  3. Authentication error (401/403) → the token may be wrong, expired, or missing write
     access. Tell the user. Don't print the token.
  4. Network error → retry once. If it still fails, ask the user to enable internet access.
     Keep working locally and push as soon as possible.
  5. Exit code 4 = lock busy for 2 minutes → check that no stuck git command is running
     (`ps aux | grep git`), then try again.
  6. Never use --force.


8.5 AUTO-PUSH SAFETY NET (background push every 4 minutes)
-------------------------------------------------------------
A background loop pushes the files every 4 minutes (anything in 3–5 minutes is fine),
so file changes are backed up even between manual pushes. Not 60 seconds: that wastes
resources and fills the history with hundreds of commits.

It is SAFE because it uses the same checkpoint.sh in AUTO mode:
  - it shares the lock with manual pushes, so they never run at the same time;
  - it skips a round while a rebase/merge is in progress;
  - it skips a round while files are still being written (changed in last 30s);
  - it does nothing if nothing changed.

Create scripts/autopush.sh:

#!/usr/bin/env bash
# Background auto-push every 4 minutes. Stop it with: kill "$(cat /tmp/autopush.pid)"
cd "$(git rev-parse --show-toplevel)" || exit 1
mkdir -p scripts/logs
echo $$ > /tmp/autopush.pid
INTERVAL="${AUTOPUSH_INTERVAL:-240}"    # seconds (180–300 recommended)
while true; do
  sleep "$INTERVAL"
  date '+%s' > scripts/logs/autopush.heartbeat
  AUTO=1 ./scripts/checkpoint.sh "auto: checkpoint $(date '+%H:%M')" \
     >> scripts/logs/autopush.log 2>&1
  # keep the log small
  tail -n 200 scripts/logs/autopush.log > scripts/logs/autopush.tmp && \
     mv scripts/logs/autopush.tmp scripts/logs/autopush.log
done
Then run:
    chmod +x scripts/autopush.sh
    mkdir -p scripts/logs
    # Start only if it isn't already running (uses a PID file; don't use pgrep/pkill -f,
    # because they also match the shell running this command)
    if ! { [ -f /tmp/autopush.pid ] && kill -0 "$(cat /tmp/autopush.pid)" 2>/dev/null; }; then
      nohup ./scripts/autopush.sh >/dev/null 2>&1 &
    fi

Check that it is still alive (the sandbox can kill background processes WITHOUT any
warning). Put this in the same bash call as a manual checkpoint, about every 5 manual
pushes:

    if [ -f /tmp/autopush.pid ] && kill -0 "$(cat /tmp/autopush.pid)" 2>/dev/null; then
      echo "auto-push: running"; tail -n 3 scripts/logs/autopush.log 2>/dev/null
    else
      echo "auto-push: STOPPED → restarting"; nohup ./scripts/autopush.sh >/dev/null 2>&1 &
    fi

Rules:
- The loop is ONLY a safety net. It saves files, NOT notes. Still update PROGRESS.md
  QUICK STATE and push manually after every meaningful micro-task. Auto commits don't
  say what was done; your notes do.
- Never trust that it is running. If it stopped, restart it (above).
- If autopush.log shows "REBASE CONFLICT" or "PUSH FAILED", handle it (section 8.4)
  and tell the user.
- autopush.log and autopush.heartbeat are in .gitignore, so they don't create commits.
- If the computer is restarted or the session resumes, start the loop again.

==========================================================================================
  9. WHEN TO CHECKPOINT (push immediately when ANY of these happens)
==========================================================================================

- A micro-task is finished (even a tiny one).
- A file was created, or meaningfully changed.
- A build, test, or run finished (success OR failure).
- A bug was found, or fixed.
- A decision was made, or the user gave new info in chat.
- 3–4 tool calls have passed since the last push (even if the micro-task isn't done).
- BEFORE a long command (big install, long build, render, long test run): push first,
  in the same bash call, then run it.
- You've been working a long time, or the chat is getting long → push now.

Don't push after EVERY single tool call. Each push costs a tool call and credits; too
many pushes means less real work before the limit. Combine the push with work in the
same bash call whenever you can (section 8.2).


==========================================================================================
 10. WORKING QUALITY RULES (so the project ends up good, not just backed up)
==========================================================================================

- PLAN FIRST: before coding, write the plan in PROGRESS.md and push it.
- SMALL, WORKING INCREMENTS: after each Step, the project should still run.
- TEST AS YOU GO: run the app, build, or tests after each meaningful change. Save
  screenshots of UI work to output/preview/.
- READ BEFORE EDITING: open a file before you change it. Don't overwrite work you
  haven't read.
- KEEP IT SIMPLE: use well-known libraries, and avoid adding dependencies you don't need.
  Explain each new dependency in DECISIONS.md.
- CLEAR CODE: meaningful names, short functions, and comments where the logic isn't
  obvious.
- ASK WHEN TRULY BLOCKED: if a requirement is unclear and guessing wrong would waste a
  lot of work, ask the user. Write the question and answer in DECISIONS.md. For small
  things, pick a sensible default and log it.
- STAY IN SCOPE: do what the task asks. Write extra ideas in PROGRESS.md →
  Problems / Notes as "Ideas for later" instead of building them.
- UPDATE README.md when setup or usage changes.


==========================================================================================
 11. FINISHING THE TASK
==========================================================================================
 1. Check every item in "Definition of Done". Run the final build and tests.
 2. Put the final output in output/, or explain how to generate it in README.md.
 3. README.md: what the project is, how to install it, how to run it, how to build it.
 4. PROGRESS.md: Overall = DONE, all boxes checked, plus a "How to use the result" section.
 5. Final checkpoint: ./scripts/checkpoint.sh "done: <short summary>"
 6. Optional milestone tag: git tag v1.0 && git push origin v1.0
 7. Tell the user in chat:
      - what was built
      - where things are in the repo (main files, output, README)
      - how to run it
      - anything left open or worth improving
      - remind them to REVOKE the GitHub token now (it was shared in chat, so it stays
        in the chat history)
 8. Stop the auto-push loop: kill "$(cat /tmp/autopush.pid)" 2>/dev/null


==========================================================================================
 12. QUICK CHECKLIST (scan this every few minutes)
==========================================================================================

[ ] Did I push after the last finished micro-task / within the last 3–4 tool calls?
[ ] Will my next command take long? → push first.
[ ] Is the AUTO-PUSH loop (section 8.5) still running? Any errors in autopush.log?
[ ] Is the QUICK STATE in PROGRESS.md up to date, with an exact NEXT ACTION?
[ ] Are new commands logged in COMMANDS.md?
[ ] Is every new dependency in package.json/requirements.txt AND in Environment setup?
[ ] Is half-done code marked TODO(agent)?
[ ] Did I write user info from chat into the repo?
[ ] Are there zero secrets in the files I'm about to commit?
[ ] If I'm stopped right now, can a stranger continue from PROGRESS.md quickly?


==========================================================================================
 13. MESSAGE TO THE NEXT AGENT
==========================================================================================

"Assume you can be stopped at any moment. Micro-task → test → log → push. Repeat.
Push smart, not constantly: after each meaningful micro-task, every 3–4 tool calls, and
before long commands. Leave the repo so a stranger can open PROGRESS.md, read QUICK
STATE, and continue right away."

==========================================================================================
  END OF FILE
==========================================================================================
