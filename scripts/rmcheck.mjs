// Reduced-motion + mobile layout check: page errors, horizontal overflow, sections visible.
import { chromium } from 'playwright';
const browser = await chromium.launch({ executablePath: process.env.CHROME, args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'] });
const errs = [];
for (const [name, vp, rm] of [['mobile-rm',{width:390,height:844},'reduce'],['tablet',{width:820,height:1180},'no-preference'],['mobile360',{width:360,height:740},'no-preference']]) {
  const page = await browser.newPage({ viewport: vp, reducedMotion: rm });
  page.on('pageerror', e => errs.push(`[${name}] PAGEERROR ${e.message}`));
  page.on('console', m => { if (m.type()==='error') errs.push(`[${name}] ${m.text().slice(0,160)}`); });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  for (let y = 0; y < 40; y++) { await page.mouse.wheel(0, 800); await page.waitForTimeout(80); }
  await page.waitForTimeout(1500);
  const info = await page.evaluate(() => {
    const W = document.documentElement.clientWidth;
    const wide = [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); return r.right > W + 2 && getComputedStyle(el).position !== 'fixed' && r.width > 0; })
      .slice(0,5).map(el => el.tagName + '.' + (el.className?.baseVal ?? el.className).toString().slice(0,40));
    const hidden = ['about','products','process','benefits','gallery','reviews','recipes','contact'].filter(id => {
      const h = document.querySelector('#'+id+' h2'); return !h || parseFloat(getComputedStyle(h).opacity) < 0.5; });
    return { scrollW: document.documentElement.scrollWidth, W, wide, hiddenHeadings: hidden, scrolled: Math.round(scrollY) };
  });
  console.log(name, JSON.stringify(info));
  await page.screenshot({ path: `output/preview/${name}-full.png`, fullPage: false });
  await page.close();
}
await browser.close();
console.log(errs.length ? errs.slice(0,10).join('\n') : 'NO PAGE ERRORS');
process.exit(0);
