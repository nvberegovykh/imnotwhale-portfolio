import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const css = readFileSync(resolve(root, 'style.css'), 'utf8');
const js = readFileSync(resolve(root, 'script.js'), 'utf8');

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, 'HTML ids must be unique');

for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
  assert.ok(ids.includes(target), `Broken in-page link: #${target}`);
}

const localReferences = [
  ...[...html.matchAll(/(?:src|href|data-full)=["']([^"']+)["']/g)].map((match) => match[1]),
  ...[...css.matchAll(/url\((?:['"])?([^'")]+)(?:['"])?\)/g)].map((match) => match[1]),
];
for (const reference of localReferences) {
  if (/^(?:https?:|mailto:|tel:|data:|#|\/\/)/i.test(reference)) continue;
  const path = reference.split(/[?#]/, 1)[0].replace(/^\.\//, '');
  assert.ok(existsSync(resolve(root, path)), `Missing local asset: ${reference}`);
}

assert.match(css, /prefers-reduced-motion:reduce[\s\S]*?\.wall-track\{animation:none\}/, 'Animated wall must respect reduced-motion preferences');
assert.match(js, /if\(!d\|\|!dialog/, 'Project dialog interaction must guard missing dialog markup');
assert.match(js, /if\(!archiveDialog\|\|!archiveImage\|\|!archiveCaption/, 'Image viewer interaction must guard missing dialog markup');

for (const [, attributes, contents] of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
  const label = contents.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  assert.ok(label || /\baria-label=["'][^"']+["']/i.test(attributes), 'Every button must have an accessible name');
}

const images = [...html.matchAll(/<img\b([^>]*)>/gi)];
for (const [, attributes] of images) {
  assert.match(attributes, /\balt=["'][^"']*["']/i, 'Every image must have an alt attribute');
}
for (const [, attributes] of html.matchAll(/<a\b([^>]*)>/gi)) {
  if (/\btarget=["']_blank["']/i.test(attributes)) {
    assert.match(attributes, /\brel=["'][^"']*(?:noopener|noreferrer)[^"']*["']/i, 'New-tab links must use noopener or noreferrer');
  }
}

const deviceKeys = [...js.slice(js.indexOf('const deviceCopy={'), js.indexOf('const range=')).matchAll(/(\w+):\[/g)].map((match) => match[1]);
for (const [, device] of html.matchAll(/data-device=["']([^"']+)["']/g)) {
  assert.ok(deviceKeys.includes(device), `Missing device mock data: ${device}`);
}

const projectData = js.slice(js.indexOf('const projectData={'), js.indexOf('const dialog='));
assert.ok(projectData.length > 0, 'Project detail data must exist');
const projectKeys = [...projectData.matchAll(/^\s*(\w+):\{/gm)].map((match) => match[1]);
const projectButtons = [...html.matchAll(/data-project="([^"]+)"/g)].map((match) => match[1]);
for (const project of projectButtons) {
  assert.ok(projectKeys.includes(project), `Missing project detail entry: ${project}`);
}

const researchCards = [...html.matchAll(/<article class="research-card">/g)].length;
assert.equal(researchCards, 14, 'Research index should preserve the fourteen documented workstreams');
assert.match(html, /github\.com\/nvberegovykh\/research-liber/, 'Research.LIBER must point to its own repository');
assert.match(html, /Persistent Spacetime/, 'Persistent Spacetime research entry must be present');
assert.equal([...html.matchAll(/class="radio-gallery"[\s\S]*?<figure>/g)].length, 1, 'Radio Club gallery must exist');
assert.equal([...html.matchAll(/assets\/projects\/radio-[^"']+\.(?:jpg|png)/g)].length, 3, 'Radio Club must contain three curated atmosphere references');
assert.equal([...html.matchAll(/class="digital-card(?: digital-feature)?"/g)].length, 16, 'Digital project index should contain sixteen documented projects');
assert.match(html, /github\.com\/nvberegovykh\/nyc-bike-parking/, 'NYC Bike Parking source repository must be linked');
assert.match(html, /id="digital-projects"/, 'Digital projects section must exist');
assert.match(css, /radio-gallery figure:not\(:first-child\)\{display:block\}/, 'All Radio Club images must remain visible');
assert.match(css, /avatar-sticker\{position:absolute;z-index:2/, 'Avatar must be positioned independently of hero copy');

for (const [, attributes, contents] of html.matchAll(/<button class="archive-image"([^>]*)>([\\s\\S]*?)<\\/button>/g)) {
  const full = attributes.match(/data-full="([^"]+)"/)?.[1];
  const image = contents.match(/<img[^>]+src="([^"]+)"/)?.[1];
  assert.ok(full && image && full === image, 'Archive lightbox source must match its thumbnail image');
}

const archiveGroups = [...html.matchAll(/data-archive-group="([^"]+)"/g)].map((match) => match[1]);
assert.equal(archiveGroups.length, 26, 'The public image archive should contain 26 source images');
assert.match(html, /BEST INTERIOR FESTIVAL · EVENT/, 'Festival image must have its own accurate label');
assert.match(html, /KOLOMNA · MATERIAL \/ DETAIL 01/, 'Archive fragments must use distinct descriptive labels');
assert.match(css, /archive-image img\{display:block;width:100%;height:clamp\(112px,11vw,156px\);object-fit:contain/, 'Archive cards must use compact contained thumbnails rather than oversized cropped images');
const archiveFilters = [...html.matchAll(/data-archive-filter="([^"]+)"/g)].map((match) => match[1]);
for (const group of new Set(archiveGroups)) {
  assert.ok(archiveFilters.includes(group), `Missing archive filter for group: ${group}`);
}

for (const requiredId of ['year', 'projectGrid', 'queuePanel', 'appFrame', 'image-archive']) {
  assert.ok(ids.includes(requiredId), `Missing required page element: #${requiredId}`);
}

console.log('Portfolio QA passed: unique IDs, internal links, local assets, project details, and image archive.');

const ideaBlock = html.slice(html.indexOf('class="idea-links"'), html.indexOf('</div>', html.indexOf('class="idea-links"')) + 6);
assert.ok(ideaBlock.includes('research-liber'), 'Research ideas should link to the research archive');
assert.ok(ideaBlock.includes('atlantist'), 'Atlantiist idea should link to its repository');
assert.ok(ideaBlock.includes('Wal.K'), 'Wal.K idea should link to its repository');
assert.ok(html.includes('https://www.instagram.com/nvberegovykh/embed'), 'Personal Instagram embed should be present');
assert.ok(html.includes('https://www.instagram.com/liber_creative/embed'), 'LIBER Instagram embed should be present');

assert.match(css, /\.topbar\{[\s\S]*?position:fixed!important/, 'Top navigation must stay visible while scrolling');
assert.match(css, /\.hero-image\{[\s\S]*?background-size:contain!important/, 'Hero background must preserve the complete image');
assert.match(css, /\.avatar-sticker\{[\s\S]*?object-fit:contain!important/, 'Hero portrait must remain fully contained');
