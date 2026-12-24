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
  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(desktopOverflow <= 1, `Desktop horizontal overflow: ${desktopOverflow}px`);
  await page.screenshot({ path: 'artifacts/desktop.png', fullPage: true });
  const project = page.locator('.project-open').first();
  await project.click();
  assert.equal(await page.locator('.project-dialog').evaluate(el => el.open), true, 'Project detail dialog opens');
  await page.locator('.dialog-close').click();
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

  assert.deepEqual(errors, [], 'No uncaught browser JavaScript errors');
  console.log('Browser QA passed: desktop, tablet, mobile, avatar bounds, four-image Radio Club gallery, navigation, dialogs, calculator, and player.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
