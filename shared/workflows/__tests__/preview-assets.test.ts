// PR #33: Product Library type illustrations and the Live App preview screens.
// Run with `npm test` in admin-web.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it } from 'node:test';
import { appScreens, appTabs, liveAppUrl, liveAppViewport } from '../../content/live-app-screens';
import { productSeed } from '../../content/product-library';
import { productTypeAlt, productTypeByCategory, productTypeByProduct, productTypeImageFor, productTypeUnmatched } from '../../content/product-type-images';

// Compiled to admin-web/.test-build/shared/workflows/__tests__, so the repo root is five levels up
const repo = resolve(__dirname, '../../../../..');
const typesDir = resolve(repo, 'shared/brand/illustrations/product-types');
const screensDir = resolve(repo, 'shared/brand/live/app-screens');

describe('Product Library type illustrations', () => {
  it('has all 63 product type illustrations', () => {
    const files = readdirSync(typesDir).filter((f) => /^type-.+\.webp$/.test(f));
    assert.equal(files.length, 63);
  });

  it('maps every sample product to an illustration, or lists it as unmatched', () => {
    const unmatched = new Set(productTypeUnmatched.map((u) => u.id));
    for (const p of productSeed) {
      const art = productTypeImageFor(p);
      if (unmatched.has(p.id)) assert.equal(art, null, `${p.id} is listed as unmatched but has an image`);
      else assert.ok(art, `${p.id} (${p.category}) has no illustration and is not listed as unmatched`);
    }
  });

  it('only maps to files that exist, each with alt text', () => {
    const used = new Set([...Object.values(productTypeByCategory), ...Object.values(productTypeByProduct)]);
    for (const file of used) {
      assert.ok(existsSync(resolve(typesDir, file)), `${file} is missing`);
      assert.match(productTypeAlt[file], /^Illustration of /);
    }
  });

  it('has no product overrides or unmatched entries for unknown records', () => {
    const ids = new Set(productSeed.map((p) => p.id));
    for (const id of [...Object.keys(productTypeByProduct), ...productTypeUnmatched.map((u) => u.id)]) assert.ok(ids.has(id), id);
  });
});

describe('Live App preview screens', () => {
  it('has a screen for every tab', () => {
    for (const id of appTabs.map((t) => t.id)) assert.ok(appScreens.some((s) => s.id === id), id);
  });

  it('can reach every detail screen from a hotspot (there is no link row)', () => {
    const targets = new Set(appScreens.flatMap((s) => s.hotspots.map((h) => h.go)));
    for (const s of appScreens.filter((x) => x.kind === 'detail')) assert.ok(targets.has(s.id), s.id);
  });

  it('shows an image with alt text, or is held back with a reason and no image', () => {
    for (const s of appScreens) {
      if (s.held) assert.equal(s.file, undefined, `${s.id} is held but has an image`);
      else {
        assert.ok(s.file && existsSync(resolve(screensDir, s.file)), `${s.id} image is missing`);
        assert.ok(s.alt && s.alt.includes(s.name), `${s.id} alt text should name the screen`);
      }
    }
  });

  it('gives every detail screen a way back', () => {
    for (const s of appScreens.filter((x) => x.kind === 'detail' && !x.held)) assert.ok(s.hotspots.some((h) => h.go === 'back'), s.id);
  });

  it('keeps every hotspot inside the screen', () => {
    for (const s of appScreens)
      for (const h of s.hotspots) {
        const { left, top, width, height } = h.box;
        assert.ok(left >= 0 && top >= 0 && left + width <= 100 && top + height <= 100, `${s.id}/${h.id}`);
      }
  });
});

// PR #34: the live app view and the brand website's store buttons
describe('Live app view and brand website links', () => {
  it('embeds exactly the public Cuidance app address, at the phone shape', () => {
    assert.equal(liveAppUrl, 'https://alyssaramirez601.github.io/Cuidance_Prototype/app/');
    assert.deepEqual(liveAppViewport, { width: 390, height: 844 });
  });

  it('points every App Store and Google Play button to the live app, in a new tab, with its label', () => {
    const html = readFileSync(resolve(repo, 'admin-web/public/brand-website/cuidance-brand-website.html'), 'utf8');
    assert.ok(!html.includes('apps.apple.com') && !html.includes('play.google.com'), 'a store link is left');
    const link = `href=\\"${liveAppUrl}\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\" aria-label=\\"Open the Cuidance web app (opens in a new tab)\\"`;
    assert.equal(html.split(link).length - 1, 6);
  });
});
