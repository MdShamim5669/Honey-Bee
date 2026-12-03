// E2E check (session #32): add to cart -> drawer -> checkout form -> SSLCommerz redirect URL.
import { chromium } from 'playwright'
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined })
const p = await b.newPage({ viewport: { width: 1280, height: 900 } })
const errs = []; p.on('pageerror', e => errs.push(e.message))
await p.goto('http://localhost:5180/', { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)
await p.locator('#products button:has-text("Add to Cart")').first().click({ force: true })
await p.waitForTimeout(1200)
await p.locator('button:has-text("Checkout")').last().click({ force: true })
await p.waitForTimeout(800)
await p.screenshot({ path: 'output/preview/checkout-form.png' })
const inputs = await p.locator('.checkout input, .checkout textarea').evaluateAll(els => els.map(e => e.name || e.type))
console.log('inputs', inputs.join(','))
const fill = { name: 'Test User', email: 't@example.com', phone: '01700000000', address: 'Road 1', city: 'Dhaka' }
for (const [k, v] of Object.entries(fill)) { const l = p.locator(`.checkout [name="${k}"]`); if (await l.count()) await l.fill(v) }
const ssl = p.locator('.checkout label:has-text("SSLCommerz"), .checkout input[value="sslcommerz"]').first()
if (await ssl.count()) await ssl.click({ force: true })
const nav = p.waitForURL(/sslcommerz\.com/, { timeout: 30000 }).then(() => 'redirected').catch(() => 'no-redirect')
await p.locator('.checkout button.btn').click({ force: true })
console.log('result', await nav, p.url().slice(0, 60)); console.log('pageerrors', errs.length, errs.slice(0,2).join(' | '))
await b.close(); process.exit(0)
