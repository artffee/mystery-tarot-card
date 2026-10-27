import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const manifest = JSON.parse(readFileSync(resolve(root, 'lib/responsive-art.json'), 'utf8'));

test('responsive artwork retains originals and only offers smaller, non-upscaled variants', () => {
  assert.ok(Object.keys(manifest).length > 700);
  for (const [original, art] of Object.entries(manifest)) {
    assert.ok(art.width > 0 && art.height > 0, original);
    const originalBytes = statSync(resolve(root, 'public' + original)).size;
    let previousWidth = 0;
    let previousBytes = 0;
    for (const [width, url] of art.variants) {
      assert.ok(width > previousWidth && width < art.width, url);
      assert.match(url, /^\/images\/(?:responsive\/[a-f0-9]+-\d+|[a-z0-9-]+\/[a-z0-9-]+-thumb)\.webp$/);
      const bytes = statSync(resolve(root, 'public' + url)).size;
      assert.ok(bytes > previousBytes && bytes < originalBytes, url);
      previousWidth = width;
      previousBytes = bytes;
    }
  }
});

test('hero option is eager, default artwork is lazy and dimensions are emitted', () => {
  const source = readFileSync(resolve(root, 'lib/responsive-art.ts'), 'utf8');
  assert.match(source, /loading: priority \? "eager" as const : "lazy" as const/);
  assert.match(source, /fetchPriority: priority \? "high" as const/);
  assert.match(source, /width: art\?\.width/);
  assert.match(source, /height: art\?\.height/);
  assert.match(source, /decoding: "async" as const/);
});
