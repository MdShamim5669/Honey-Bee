// DOM-level runtime check (no screenshot viewing): console errors, bee canvas size, sections, nav links.
import { chromium } from 'playwright';
const browser = await chromium.launch({ executablePath: process.env.CHROME, args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'] });
const errors = [];
for (const [name, vp] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]) {
  const page = await browser.newPage({ viewport: vp });
  page.on('console', m => { if (m.type()==='error'||m.type()==='warning') errors.push(`[${name}] ${m.type()}: ${m.text().slice(0,200)}`); });
  page.on('pageerror', e => errors.push(`[${name}] PAGEERROR ${e.message}`));
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(5000);
  const info = await page.evaluate(() => {
    const c = document.querySelector('.hero__bee canvas'); const r = c?.getBoundingClientRect();
    const ids = ['home','about','products','process','benefits','gallery','reviews','recipes','contact'];
    return { canvas: c ? `${Math.round(r.width)}x${Math.round(r.height)} @${Math.round(r.left)},${Math.round(r.top)} attr ${c.width}x${c.height}` : 'NONE',
      missing: ids.filter(i => !document.getElementById(i)), h1: document.querySelectorAll('h1').length,
      navLinks: [...document.querySelectorAll('nav a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1 && !document.querySelector(h)) };
  });
  console.log(name, JSON.stringify(info));
  await page.screenshot({ path: `output/preview/${name}-hero.png` });
  await page.close();
}
await browser.close();
console.log(errors.length ? errors.slice(0,20).join('\n') : 'NO CONSOLE ERRORS');
process.exit(0);
