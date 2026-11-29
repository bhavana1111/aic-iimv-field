// Usage: node scripts/qa.mjs <url>
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const url = process.argv[2] ?? 'http://localhost:4173/aic-iimv-field/';
const widths = [375, 768, 1280, 1440];
mkdirSync('qa/screenshots', { recursive: true });
const failures = [];
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) failures.push(msg); };

const browser = await chromium.launch();
const inView = (page, id) =>
  page.evaluate((id) => {
    const r = document.getElementById(id).getBoundingClientRect();
    return r.top < window.innerHeight * 0.5 && r.bottom > 0;
  }, id);

for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push(`request failed: ${r.url()}`));
  await page.goto(url, { waitUntil: 'networkidle' });

  const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  check(overflow.sw <= overflow.iw, `${w}px no horizontal overflow (scrollWidth ${overflow.sw} <= ${overflow.iw})`);
  await page.screenshot({ path: `qa/screenshots/full-${w}.png`, fullPage: true });

  const mobile = w <= 880;
  const navIds = await page.$$eval('.nav__link', (as) => as.map((a) => a.getAttribute('href').slice(1)));
  for (const id of navIds) {
    if (mobile) {
      await page.click('.nav__toggle');
      check((await page.getAttribute('.nav__toggle', 'aria-expanded')) === 'true', `${w}px menu opens (for #${id})`);
      check(await page.evaluate(() => document.body.classList.contains('menu-open')), `${w}px body scroll locked`);
    }
    await page.click(`.nav__link[href="#${id}"]`);
    await page.waitForTimeout(500);
    check(await inView(page, id), `${w}px nav -> #${id} in view`);
    if (mobile) check((await page.getAttribute('.nav__toggle', 'aria-expanded')) === 'false', `${w}px menu closes on link click`);
    check((await page.getAttribute(`.nav__link[href="#${id}"]`, 'aria-current')) === 'true', `${w}px scroll-spy marks #${id}`);
  }
  if (mobile) {
    await page.click('.nav__toggle');
    await page.screenshot({ path: `qa/screenshots/menu-${w}.png` });
    await page.keyboard.press('Escape');
    check((await page.getAttribute('.nav__toggle', 'aria-expanded')) === 'false', `${w}px menu closes on Esc`);
    check(!(await page.evaluate(() => document.body.classList.contains('menu-open'))), `${w}px scroll unlocked after Esc`);
  }

  // Hero CTAs + in-page links
  for (const href of ['#offer', '#contact']) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.click(`.hero__ctas a[href="${href}"]`);
    await page.waitForTimeout(500);
    check(await inView(page, href.slice(1)), `${w}px hero CTA ${href} in view`);
  }
  check(errors.length === 0, `${w}px zero console errors ${errors.length ? JSON.stringify(errors) : ''}`);
  await ctx.close();
}

// Link inventory
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
const links = await page.$$eval('a[href]', (as) => as.map((a) => ({ href: a.getAttribute('href'), target: a.target, rel: a.rel })));
const ids = await page.$$eval('[id]', (els) => els.map((e) => e.id));
for (const l of links) {
  if (l.href.startsWith('#')) check(ids.includes(l.href.slice(1)), `anchor ${l.href} exists`);
  else if (l.href.startsWith('http')) check(l.target === '_blank' && l.rel.includes('noopener') && l.rel.includes('noreferrer'), `external ${l.href} has target/rel`);
  else check(/^(mailto|tel):/.test(l.href), `link ${l.href} is mailto/tel`);
}
console.log('EXTERNAL', [...new Set(links.filter((l) => l.href.startsWith('http')).map((l) => l.href))].join(' '));
const h1 = await page.$$eval('h1', (h) => h.length);
check(h1 === 1, `exactly one h1 (found ${h1})`);
const phs = await page.$$eval('[data-placeholder]', (p) => p.map((x) => x.textContent));
console.log('PLACEHOLDERS', JSON.stringify(phs));
await browser.close();
console.log(failures.length ? `\n${failures.length} FAILURES` : '\nALL CHECKS PASSED');
process.exit(failures.length ? 1 : 0);
