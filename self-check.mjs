import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

const required = ['PLAN.md', 'index.html', 'styles.css', 'script.js', 'README.md', 'self-check.mjs', 'PALETTE.md', 'PRODUCT.md'];
for (const f of required) {
  assert.ok(fs.existsSync(path.join(root, f)), `missing ${f}`);
}

const html = read('index.html');
const css = read('styles.css');
const js = read('script.js');
const readme = read('README.md');
const plan = read('PLAN.md');

// Core content
for (const text of [
  'ORBIT',
  'Prediction markets.<br><em>More possibilities.</em>',
  'Borrow without posting extra collateral.',
  'id="market"',
  'id="protocol"',
  'id="credit"',
  'id="resolution"',
  'Interactive sample market',
  'The Protocol',
  'Portfolio-backed loan demo',
  'Resolution',
]) assert.ok(html.includes(text), `missing html text: ${text}`);

// Product constraints
assert.ok(!/collateral-free lending|unsecured lending/i.test(html), 'html contains forbidden lending claim');
assert.ok(!/collateral slider|LTV slider/i.test(html), 'html contains forbidden collateral/LTV slider language');
assert.ok(html.includes('no extra collateral') || html.includes('without posting extra collateral'), 'missing no-extra-collateral messaging');
assert.ok(/proposed architecture/i.test(html), 'missing proposed architecture label');
assert.ok(/illustrative/i.test(html), 'missing illustrative labeling');
assert.ok(html.includes('cannot guarantee zero loss'), 'missing liquidation risk note');
assert.ok(!/live metrics|audited|guaranteed returns|loan approvals/i.test(html.replace('no loan approvals', '').replace('no guaranteed outcomes', '')), 'contains forbidden claims');

// Palette
for (const color of ['#2A4343', '#416B66', '#646756', '#F1D49A', '#D35E36', '#C0C29D']) {
  assert.ok(css.includes(color), `missing palette color ${color}`);
}

// Accessibility/progressive enhancement
for (const pattern of [
  /class="skip-link"/,
  /id="main"/,
  /<nav[\s\S]*aria-label="Primary"/,
  /aria-expanded="false"/,
  /aria-controls="nav-links"/,
  /prefers-reduced-motion/,
  /:focus-visible/,
  /aria-live="polite"/,
  /for="portfolio-value"/,
  /for="borrow-amount"/,
  /for="stress"/,
]) assert.ok(pattern.test(html + css), `missing accessibility/progressive pattern ${pattern}`);

// Interaction hooks
for (const id of ['yes-prob', 'no-prob', 'portfolio-value', 'borrow-amount', 'stress', 'loan-status']) {
  assert.ok(html.includes(`id="${id}"`), `missing id ${id}`);
}
assert.ok(js.includes('IntersectionObserver'), 'missing IntersectionObserver reveal');
assert.ok(js.includes('setMarket'), 'missing market interaction');
assert.ok(js.includes('updateLoanDemo'), 'missing loan demo');
assert.ok(html.includes('protocol-steps') && !html.includes('protocol-stack'), 'protocol must replace the old architecture');
for (const text of ['Borrower', 'Bond only', 'Complete pair', 'Directional shares', 'Pooled approval remains closed', 'Arc Testnet']) assert.ok(html.toLowerCase().includes(text.toLowerCase()), `missing protocol content: ${text}`);

// CTAs/anchors
const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
for (const href of hrefs) {
  if (href.startsWith('#')) {
    const id = href.slice(1);
    assert.ok(html.includes(`id="${id}"`), `missing anchor target ${href}`);
  } else if (href.startsWith('mailto:')) {
    assert.ok(/^mailto:[^@]+@[^@]+$/.test(href), `bad mailto ${href}`);
  } else if (href.endsWith('.css') || href.endsWith('.js') || href.startsWith('assets/')) {
    assert.ok(fs.existsSync(path.join(root, href)), `missing asset ${href}`);
  } else {
    assert.fail(`unexpected href ${href}`);
  }
}

// README and plan
assert.ok(readme.includes('node self-check.mjs'), 'README missing self-check command');
assert.ok(plan.includes('PALETTE.md') && plan.includes('PRODUCT.md'), 'PLAN missing requirement references');

console.log('self-check: PASS');
