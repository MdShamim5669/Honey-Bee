// Runtime check: open the built site (vite preview on :4173), log console errors, take screenshots.
import { chromium } from 'playwright';
const url = process.argv[2] || 'http://localhost:4173/';
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args:['--use-gl=swiftshader','--enable-webgl'] });
const errors = [];
for (const [name, vp] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]) {
  const page = await browser.newPage({ viewport: vp });
  page.on('console', m => { if (m.type()==='error') errors.push(`[${name}] ${m.text()}`); });
  page.on('pageerror', e => errors.push(`[${name}] PAGEERROR ${e.message}`));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  await page.screenshot({ path: `output/preview/${name}-hero.png` });
  for (const id of ['about','products','process','benefits','gallery','reviews','recipes','contact']) {
    await page.evaluate(i => document.getElementById(i)?.scrollIntoView(), id);
    await page.waitForTimeout(1200);
    if (name==='desktop' || ['products','contact'].includes(id)) await page.screenshot({ path: `output/preview/${name}-${id}.png` });
  }
  await page.close();
}
await browser.close();
console.log(errors.length ? errors.slice(0,30).join('\n') : 'NO CONSOLE ERRORS');
process.exit(0);
