// All site copy and data in one place (realistic placeholder content).
export const NAV = ['Home', 'About', 'Products', 'Process', 'Benefits', 'Gallery', 'Reviews', 'Recipes', 'Contact']

export const MEGA = [
  { name: 'Raw Honey', desc: 'Unfiltered, unheated', img: '/images/jar-4.webp', filter: 'Raw Honey' },
  { name: 'Manuka Honey', desc: 'MGO 400+ certified', img: '/images/jar-1.webp', filter: 'Manuka' },
  { name: 'Honeycomb', desc: 'Cut straight from the frame', img: '/images/comb.webp', filter: 'Honeycomb' },
  { name: 'Gift Boxes', desc: 'Curated golden sets', img: '/images/jar-3.webp', filter: 'Gift Sets' },
  { name: 'Beeswax Products', desc: 'Candles & balms', img: '/images/beeswax.webp', filter: 'All' },
]

export const FILTERS = ['All', 'Raw Honey', 'Manuka', 'Flavored', 'Honeycomb', 'Gift Sets']

// honey = liquid colour, lid = lid colour used by the SVG <Jar/>
export const PRODUCTS = [
  { id: 'wildflower', name: 'Wildflower Raw Honey', cat: 'Raw Honey', price: 18, rating: 4.9, badge: 'Best Seller', honey: '#F5B301', lid: '#2B1A0E' },
  { id: 'acacia', name: 'Acacia Clear Honey', cat: 'Raw Honey', price: 21, rating: 4.8, honey: '#FFD54A', lid: '#B8650A' },
  { id: 'manuka400', name: 'Manuka MGO 400+', cat: 'Manuka', price: 54, rating: 5.0, badge: 'Best Seller', honey: '#B8650A', lid: '#2B1A0E' },
  { id: 'manuka100', name: 'Manuka MGO 100+', cat: 'Manuka', price: 32, rating: 4.7, honey: '#C97A10', lid: '#6B8E23' },
  { id: 'cinnamon', name: 'Cinnamon Whipped Honey', cat: 'Flavored', price: 16, rating: 4.8, badge: 'New', honey: '#E0A040', lid: '#8A4B12' },
  { id: 'lemon', name: 'Lemon Ginger Honey', cat: 'Flavored', price: 17, rating: 4.6, honey: '#F7C531', lid: '#6B8E23' },
  { id: 'comb', name: 'Raw Honeycomb Frame', cat: 'Honeycomb', price: 29, rating: 4.9, badge: 'New', honey: '#F0A800', lid: '#E09200' },
  { id: 'giftset', name: 'Golden Trio Gift Set', cat: 'Gift Sets', price: 49, rating: 5.0, honey: '#E09200', lid: '#2B1A0E' },
]
export const SIZES = { '250g': 1, '500g': 1.8, '1kg': 3.2 }

export const SERVICES = [
  { title: 'Raw Harvesting', text: 'Hand-uncapped frames, never heated above hive temperature.', icon: 'Flower2' },
  { title: 'Lab Tested Purity', text: 'Every batch tested for pollen, moisture and adulteration.', icon: 'FlaskConical' },
  { title: 'Eco Packaging', text: 'Recyclable glass, compostable wraps, zero plastic.', icon: 'Leaf' },
  { title: 'Fast Delivery', text: 'Packed to order and at your door within 48 hours.', icon: 'Truck' },
]
export const STATS = [
  { n: 50000, s: '+', label: 'Happy Customers' },
  { n: 120, s: '+', label: 'Hives' },
  { n: 25, s: '+', label: 'Years Experience' },
  { n: 15, s: '+', label: 'Honey Varieties' },
]

export const STEPS = [
  { t: 'Healthy Hives', d: 'Strong colonies on chemical-free land, checked weekly by our keepers.' },
  { t: 'Nectar Collection', d: 'Our bees forage clover, acacia and wildflowers within three miles.' },
  { t: 'Careful Harvest', d: 'Only surplus, fully capped frames are taken — the colony keeps plenty.' },
  { t: 'Cold Extraction', d: 'Spun slowly at hive temperature to protect enzymes and aroma.' },
  { t: 'Lab Testing', d: 'Each batch is tested for purity, moisture and pollen origin.' },
  { t: 'Bottled with Love', d: 'Poured by hand into glass, sealed and numbered on our farm.' },
]

export const BENEFITS = [
  { t: 'Boosts Immunity', d: 'Natural enzymes and propolis traces.', icon: 'ShieldPlus' },
  { t: 'Natural Energy', d: 'Slow, clean fuel without the crash.', icon: 'Zap' },
  { t: 'Antioxidant Rich', d: 'Flavonoids and phenolic acids.', icon: 'Sparkles' },
  { t: 'Soothes Throat', d: 'A spoonful calms a scratchy throat.', icon: 'Droplet' },
  { t: 'Skin Care', d: 'Gentle, hydrating and antibacterial.', icon: 'Heart' },
  { t: 'Gut Health', d: 'Prebiotic oligosaccharides.', icon: 'Sprout' },
]
export const COMPARE = [
  ['Raw & unpasteurised', true, false],
  ['Single-origin, traceable hives', true, false],
  ['Lab tested every batch', true, false],
  ['No added sugar or syrups', true, false],
  ['Natural pollen & enzymes', true, false],
  ['Glass, plastic-free packaging', true, false],
]

export const GALLERY = [
  { src: '/images/gallery-2.webp', cap: 'Nectar season on wild asters', w: 1280, h: 1011 },
  { src: '/images/hive-2.webp', cap: 'Our painted hive wall', w: 1280, h: 853 },
  { src: '/images/gallery-3.webp', cap: 'Sweet clover forager', w: 1280, h: 1792 },
  { src: '/images/comb.webp', cap: 'A perfect capped frame', w: 960, h: 720 },
  { src: '/images/beekeeper.webp', cap: 'Lighting the smoker at dawn', w: 1280, h: 852 },
  { src: '/images/gallery-1.webp', cap: 'Homeward bound with pollen', w: 1280, h: 853 },
  { src: '/images/flower.webp', cap: 'The meadow in late spring', w: 1280, h: 1707 },
  { src: '/images/jar-4.webp', cap: 'Freshly poured', w: 960, h: 1438 },
  { src: '/images/hive-1.webp', cap: 'Where it all began, 1998', w: 1280, h: 971 },
]

export const REVIEWS = [
  { name: 'Amelia Hart', city: 'London', text: 'The wildflower honey tastes like summer in a jar. I have never gone back to supermarket honey.' },
  { name: 'Rahim Chowdhury', city: 'Dhaka', text: 'Beautiful packaging, fast delivery, and the Manuka really helped my throat over winter.' },
  { name: 'Sofia Rossi', city: 'Milan', text: 'You can taste the flowers. The honeycomb on warm toast is pure luxury.' },
  { name: 'Daniel Kim', city: 'Seoul', text: 'Lab reports on every batch — finally a brand I trust. The gift set was a hit.' },
  { name: 'Noor Ahmed', city: 'Dubai', text: 'Silky, floral and never too sweet. My morning tea is not complete without it.' },
]
export const PRESS = ['Vogue Living', 'The Guardian', 'Bon Appétit', 'Monocle', 'Food & Wine']

export const RECIPES = [
  { title: 'Honey Lemon Tea', tag: 'Drinks', time: '5 min read', img: '/images/tea.webp', text: 'A warm, golden cup with fresh lemon, ginger and a generous spoon of raw honey.' },
  { title: 'Honey Glazed Salmon', tag: 'Dinner', time: '8 min read', img: '/images/salmon.webp', text: 'Sticky, caramelised salmon with soy, garlic and our Manuka glaze.' },
  { title: 'Honey Oat Cookies', tag: 'Baking', time: '6 min read', img: '/images/cookies.webp', text: 'Chewy oat cookies sweetened only with wildflower honey and brown butter.' },
]

export const FAQ = [
  { q: 'Is your honey really raw?', a: 'Yes. We never heat our honey above hive temperature (35°C) and we only strain it — no ultra-filtration, no pasteurisation.' },
  { q: 'What is the shelf life?', a: 'Honey never truly spoils. We print a best-before date of 3 years, but stored sealed and dry it will keep for much longer.' },
  { q: 'How fast is shipping?', a: 'Orders before 2pm ship the same day. Standard delivery takes 1–3 working days; free over $40.' },
  { q: 'Why has my honey crystallised?', a: 'Crystallisation is a natural sign of raw honey. Warm the jar gently in water below 40°C to make it liquid again.' },
  { q: 'What is your returns policy?', a: 'If you are not delighted, contact us within 30 days and we will refund or replace your jar — no questions asked.' },
]
