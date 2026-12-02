import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: process.env.CHROME });
const p = await b.newPage({viewport:{width:1440,height:900}});
await p.goto('http://localhost:4173/',{waitUntil:'networkidle'});
const t0 = await p.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return {dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd)}});
await p.evaluate(()=>document.getElementById('reviews').scrollIntoView()); await p.waitForTimeout(2500);
console.log(JSON.stringify(t0), 'slides:', await p.locator('#reviews .swiper-slide').count());
await b.close(); process.exit(0);
