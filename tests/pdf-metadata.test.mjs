import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');
const folder = resolve(root, 'public/downloads');
const metadata = JSON.parse(readFileSync(resolve(root, 'lib/pdf-metadata.json'), 'utf8'));

test('download metadata covers existing PDFs and detects changed source files', () => {
  assert.deepEqual(Object.keys(metadata).sort(), readdirSync(folder).filter(file => file.endsWith('.pdf')).sort());
  for (const [file, data] of Object.entries(metadata)) {
    assert.ok(Number.isInteger(data.pages) && data.pages > 0, file);
    assert.equal(statSync(resolve(folder, file)).size, data.bytes, file);
  }
});

test('displayed page counts match actual PDFs', t => {
  if (spawnSync('pdfinfo', ['-v']).error?.code === 'ENOENT') return t.skip('pdfinfo is not installed');
  for (const [file, data] of Object.entries(metadata)) {
    const result = spawnSync('pdfinfo', [resolve(folder, file)], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(Number(result.stdout.match(/^Pages:\s+(\d+)/m)?.[1]), data.pages, file);
  }
});
