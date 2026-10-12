import test from 'node:test';
import assert from 'node:assert/strict';
import { drawMysteryCards } from '../lib/mystery-draw.mjs';
const pool=['a','b','c','d'].flatMap(deck=>Array.from({length:5},(_,i)=>({deck,code:deck+i})));
test('one-card draws return one valid card',()=>{
  for(let i=0;i<50;i++){const result=drawMysteryCards(pool,1,true);assert.equal(result.length,1);assert.ok(pool.includes(result[0]));}
});
test('mixed three-card readings use three different decks without duplicates',()=>{
  for(let i=0;i<100;i++){const result=drawMysteryCards(pool,3,true);assert.equal(result.length,3);assert.equal(new Set(result.map(c=>c.deck)).size,3);assert.equal(new Set(result.map(c=>c.code)).size,3);}
});
test('single-deck readings never repeat a card',()=>{
  const result=drawMysteryCards(pool.filter(c=>c.deck==='a'),3,false,()=>0);
  assert.equal(result.length,3);assert.equal(new Set(result.map(c=>c.code)).size,3);assert.ok(result.every(c=>c.deck==='a'));
});
test('small mixed pools fill remaining positions without repeating cards',()=>{
  const result=drawMysteryCards(pool.filter(c=>c.deck==='a'||c.deck==='b'),3,true,()=>0);
  assert.equal(result.length,3);assert.equal(new Set(result.map(c=>c.code)).size,3);assert.equal(new Set(result.map(c=>c.deck)).size,2);
});
