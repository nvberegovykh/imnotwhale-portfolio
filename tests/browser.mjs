import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const root = process.cwd();
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.webmanifest':'application/manifest+json' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const safe = normalize(pathname).replace(/^([.][.][/\\\\])+/, '').replace(/^[/\\\\]+/, '');
    const file = join(root, safe || 'index.html');
    if (!file.startsWith(root)) throw new Error('Invalid path');
    const info = await stat(file);
    if (!info.isFile()) throw new Error('Not a file');
    res.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404); res.end('Not found');
  }
});
await new Promise(resolve => server.listen(4173, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
const errors = [];
try {
  await mkdir('artifacts', { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1 });
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(350);
  assert.equal(await page.locator('h1').count(), 1, 'Desktop: one primary heading');
  assert.equal(await page.locator('#radio-club').count(), 1, 'Radio Club section exists');
  assert.equal(await page.locator('#research-title').count(), 1, 'Research index exists');
  assert.equal(await page.locator('.digital-card').count(), 16, 'Digital project index has sixteen entries');
  assert.equal(await page.locator('.digital-card a[href="https://github.com/nvberegovykh/nyc-bike-parking"]').count(), 1, 'NYC Bike Parking source is linked');
  const hiddenReveals = await page.locator('.reveal').evaluateAll(items => items.filter(el => {
    const style = getComputedStyle(el);
    return style.opacity === '0' || style.visibility === 'hidden';
  }).length);
  assert.equal(hiddenReveals, 0, 'All editorial content remains visible without scroll-triggered reveal state');
  const navStatusOverlap = await page.evaluate(() => {
    const nav = document.querySelector('.nav-links').getBoundingClientRect();
    const status = document.querySelector('.section-status').getBoundingClientRect();
    return nav.left < status.right && nav.right > status.left && nav.top < status.bottom && nav.bottom > status.top;
  });
  assert.equal(navStatusOverlap, false, 'Section status must not overlap desktop navigation');
  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(desktopOverflow <= 1, `Desktop horizontal overflow: ${desktopOverflow}px`);
  await page.screenshot({ path: 'artifacts/desktop.png', fullPage: true });
  const project = page.locator('.project-open').first();
  await project.click();
  assert.equal(await page.locator('.project-dialog').evaluate(el => el.open), true, 'Project detail dialog opens');
  assert.equal(await page.locator('#dialogImage').isVisible(), true, 'Project detail shows its matching source image');
  assert.ok((await page.locator('#dialogImage').getAttribute('src')).includes('sochi-villas-render.jpg'), 'Project detail image matches Sochi card');
  await page.locator('.dialog-close').click();
  for (const card of await page.locator('.project-open').all()) {
    const thumbnail = card.locator('img');
    const expectedSource = await thumbnail.count() ? await thumbnail.getAttribute('src') : null;
    await card.click();
    assert.equal(await page.locator('.project-dialog').evaluate(el => el.open), true, 'Every project field note opens');
    if (expectedSource) {
      assert.equal(await page.locator('#dialogImage').isVisible(), true, 'Image-backed project shows its image');
      assert.ok((await page.locator('#dialogImage').getAttribute('src')).endsWith(expectedSource), 'Project dialog image matches its own card');
    } else {
      assert.equal(await page.locator('#dialogImage').isVisible(), false, 'Concept-only project does not inherit another project image');
    }
    await page.locator('.dialog-close').click();
  }
  await page.locator('.device[data-device="venue"]').click();
  assert.match(await page.locator('#mockStatus').textContent(), /VENUE DISPLAY/);
  await page.locator('.queue-toggle').click();
  assert.equal(await page.locator('#queuePanel').isVisible(), true, 'Listening index opens');
  await page.locator('.queue-toggle').click();
  await page.locator('#accountsRange').evaluate(el => { el.value = '200'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  assert.equal((await page.locator('#poolRevenue').textContent()).replaceAll(',', ''), '$19800', 'Calculator responds to slider');

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  mobile.on('pageerror', error => errors.push(error.message));
  await mobile.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await mobile.waitForTimeout(350);
  const menu = mobile.locator('.menu-button');
  assert.equal(await menu.isVisible(), true, 'Mobile menu is visible');
  await menu.click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'true', 'Mobile menu exposes expanded state');
  assert.equal(await mobile.locator('.nav-links a').first().isVisible(), true, 'Mobile navigation links appear');
  await mobile.locator('.nav-links a[href="#radio-club"]').click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'false', 'Mobile navigation closes after selection');

  const avatar = mobile.locator('.avatar-sticker');
  const avatarBox = await avatar.boundingBox();
  const heroBox = await mobile.locator('.hero').boundingBox();
  assert.ok(avatarBox && avatarBox.width > 0 && avatarBox.height > 0, 'Avatar has a rendered box');
  assert.ok(avatarBox.y >= heroBox.y - 1 && avatarBox.y + avatarBox.height <= heroBox.y + heroBox.height + 1, 'Avatar remains inside hero bounds');
  assert.ok(await avatar.evaluate(el => el.complete && el.naturalWidth > 0), 'Avatar source image loads');

  const mobileOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(mobileOverflow <= 1, `Mobile horizontal overflow: ${mobileOverflow}px`);
  await mobile.locator('.archive-filter-btn[data-archive-filter="event"]').click();
  assert.equal(await mobile.locator('.archive-image:not([hidden])').count(), 1, 'Festival/event archive filter isolates the event image');
  assert.equal(await mobile.locator('.archive-image[hidden]').count(), 25, 'Other archive images are hidden while event filter is active');
  await mobile.locator('.archive-filter-btn[data-archive-filter="all"]').click();
  assert.equal(await mobile.locator('.archive-image:not([hidden])').count(), 26, 'All archive images return after clearing the filter');
  const galleryVisibility = await mobile.locator('.radio-gallery figure').evaluateAll(figures => figures.map(el => getComputedStyle(el).display !== 'none'));
  assert.equal(galleryVisibility.length, 4, 'All four Radio Club reference images are present');
  assert.ok(galleryVisibility.every(Boolean), 'All Radio Club images remain visible on mobile');
  const galleryLoads = await mobile.locator('.radio-gallery img').evaluateAll(images => images.every(img => img.complete && img.naturalWidth > 0));
  assert.ok(galleryLoads, 'All four Radio Club reference images load');
  const playerBox = await mobile.locator('.player').boundingBox();
  assert.ok(playerBox && playerBox.x >= -1 && playerBox.x + playerBox.width <= 391, 'Mobile listening player fits the viewport');
  await mobile.screenshot({ path: 'artifacts/mobile.png', fullPage: true });

  const narrow = await browser.newPage({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await narrow.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  const narrowAvatar = await narrow.locator('.avatar-sticker').boundingBox();
  const narrowHero = await narrow.locator('.hero').boundingBox();
  assert.ok(narrowAvatar && narrowHero && narrowAvatar.y >= narrowHero.y - 1 && narrowAvatar.y + narrowAvatar.height <= narrowHero.y + narrowHero.height + 1, 'Avatar remains inside hero bounds at 360px');
  const narrowGallery = await narrow.locator('.radio-gallery figure').evaluateAll(figures => figures.every(el => getComputedStyle(el).display !== 'none'));
  assert.ok(narrowGallery, 'All Radio Club images remain visible at 360px');
  const narrowOverflow = await narrow.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(narrowOverflow <= 1, `Narrow mobile horizontal overflow: ${narrowOverflow}px`);
  const tablet = await browser.newPage({ viewport: { width: 768, height: 1024 }, deviceScaleFactor: 1 });
  await tablet.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  const tabletOverflow = await tablet.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(tabletOverflow <= 1, `Tablet horizontal overflow: ${tabletOverflow}px`);

  for (const width of [320, 360, 390, 520, 760, 820, 980, 1024, 1280, 1440]) {
    const probe = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    await probe.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
    const diagnostics = await probe.evaluate(() => {
      const offenders = [...document.querySelectorAll('body *')].map(el => {
        const rect = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        let ancestor = el.parentElement, clipped = false;
        while (ancestor && ancestor !== document.body) {
          const overflow = getComputedStyle(ancestor).overflowX;
          if (['hidden','clip','auto','scroll'].includes(overflow)) { clipped = true; break; }
          ancestor = ancestor.parentElement;
        }
        return { tag: el.tagName.toLowerCase(), id: el.id || '', className: typeof el.className === 'string' ? el.className.split(' ').slice(0,2).join('.') : '', left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width), position: style.position, clipped };
      }).filter(item => item.width && (item.left < -1 || item.right > innerWidth + 1) && item.position !== 'fixed' && !item.clipped);
      return { scrollWidth: document.documentElement.scrollWidth, clientWidth: innerWidth, offenders: offenders.slice(0,12) };
    });
    assert.ok(diagnostics.scrollWidth <= width + 1, `Horizontal overflow at ${width}px: ${JSON.stringify(diagnostics)}`);
    assert.equal(diagnostics.offenders.length, 0, `Visible elements exceed viewport at ${width}px: ${JSON.stringify(diagnostics.offenders)}`);
    if (width <= 1020) assert.equal(await probe.locator('.menu-button').isVisible(), true, `Compact navigation is visible at ${width}px`);
    if (width > 1020) assert.equal(await probe.locator('.nav-links').isVisible(), true, `Full navigation is visible at ${width}px`);
    await probe.close();
  }
  assert.equal(await page.locator('.section-rail a').count(), 9, 'Section rail has nine destinations');
  assert.equal(await page.locator('.section-rail a[aria-current="location"]').count(), 1, 'Section rail exposes one active section');
  assert.deepEqual(errors, [], 'No uncaught browser JavaScript errors');
  console.log('Browser QA passed: desktop, tablet, mobile, avatar bounds, four-image Radio Club gallery, navigation, dialogs, calculator, and player.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
