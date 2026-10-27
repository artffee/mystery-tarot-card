import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = p => readFileSync(new URL('../'+p, import.meta.url),'utf8');
test('homepage has three distinct truthful visitor paths',()=>{
 const home=read('app/page.tsx');
 for(const label of ['Get a Reading','Free Printable Cards','Join the Physical Card Waitlist','coming soon','Planned from $7/month','Browse all decks']) assert.ok(home.includes(label),label);
 for(const removed of ['everydayDecks.map','cosmicDecks.map']) assert.ok(!home.includes(removed));
 assert.ok(existsSync(new URL('../app/pages/free-printable-cards/page.tsx',import.meta.url)));
});
test('PDF navigation points to matching download anchor and preserves waitlist distinction',()=>{
 assert.ok(read('components/deck-downloads.tsx').includes('id="deck-downloads"'));
 assert.ok(read('app/pages/free-printable-cards/page.tsx').includes('#deck-downloads'));
 assert.ok(read('app/page.tsx').includes('no payment or subscription starts today'));
});
