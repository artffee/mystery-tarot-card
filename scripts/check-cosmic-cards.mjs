import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import ts from "typescript";

const root = resolve(import.meta.dirname, "..");
const data = JSON.parse(readFileSync(resolve(root, "lib/cosmic-card-data.json"), "utf8"));
const coffeeData = JSON.parse(readFileSync(resolve(root, "lib/coffee-card-data.json"), "utf8"));
const moduleUrl = source => `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
const tsModuleUrl = path => {
  const source = ts.transpileModule(readFileSync(resolve(root, path), "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  }).outputText;
  return moduleUrl(source);
};
const importTs = path => import(tsModuleUrl(path));
const { cosmicDecks } = await importTs("lib/cosmic-decks.ts");
const { filterGalleryCards } = await importTs("lib/gallery-filters.ts");

assert.equal(data.length, 312);
assert.equal(new Set(data.map(c => c.slug)).size, 312);
assert.equal(new Set(data.map(c => c.code)).size, 312);
assert.equal(cosmicDecks.length, 4);
for (const deck of cosmicDecks) {
  const cards = data.filter(c => c.deck === deck.slug);
  assert.equal(cards.length, 78, deck.slug);
  assert.deepEqual(cards.map(c => c.index), Array.from({ length: 78 }, (_, n) => n));
  for (const suit of ["Major Arcana", "Wands", "Cups", "Swords", "Pentacles"]) {
    assert.equal(cards.filter(c => c.suit === suit).length, suit === "Major Arcana" ? 22 : 14, `${deck.slug}: ${suit}`);
  }
  assert.ok(cards.some(c => c.code === deck.coverCard));
  assert.ok(existsSync(resolve(root, "public" + deck.back)));
  for (const item of deck.downloads) {
    const path = resolve(root, "public/downloads", item.file);
    assert.ok(existsSync(path), item.file);
    assert.ok(statSync(path).size < 25 * 1024 * 1024, item.file);
  }
}
for (const card of data) {
  assert.ok(card.name && card.reading && card.subtitle && card.keywords.length, card.code);
  for (const image of [card.image, card.thumbnail]) assert.ok(existsSync(resolve(root, "public" + image)), image);
  assert.ok(card.slug.startsWith(card.deck + "-"));
}
const gallery = data.map(c => ({ ...c, deckName: cosmicDecks.find(d => d.slug === c.deck).name }));
assert.equal(filterGalleryCards(gallery, "", "all", "all").length, 312);
assert.equal(filterGalleryCards(gallery, "", "all", "Major Arcana").length, 88);
assert.equal(filterGalleryCards(gallery, "", "angels-of-the-aether", "Cups").length, 14);
assert.equal(filterGalleryCards(gallery, "the star", "all", "Major Arcana").length, 4);
assert.equal(filterGalleryCards(gallery, "flamingo", "power-animal-divine", "all")[0].code, "pd17");
assert.equal(filterGalleryCards(gallery, "  FLAMINGO  HOPE ", "all", "all")[0].code, "pd17");
assert.equal(filterGalleryCards(gallery, "zzzz-no-such-card", "all", "all").length, 0);
assert.equal(filterGalleryCards(gallery, "flamingo", "angels-of-the-aether", "all").length, 0);

// The Power Animals slot in both everyday catalogues must use the complete illustrated deck.
let catalogSource = ts.transpileModule(readFileSync(resolve(root, "lib/cards.ts"), "utf8"), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
for (const [specifier, path] of [["@/lib/office-cards", "lib/office-cards.ts"], ["@/lib/cosmic-decks", "lib/cosmic-decks.ts"]]) {
  catalogSource = catalogSource.replaceAll(JSON.stringify(specifier), JSON.stringify(tsModuleUrl(path)));
}
catalogSource = catalogSource.replace(/"(@\/lib\/[^"\n]+\.json)"/g, (_match, specifier) => {
  const json = JSON.parse(readFileSync(resolve(root, specifier.slice(2)), "utf8"));
  return JSON.stringify(moduleUrl(`export default ${JSON.stringify(json)};`));
});
const catalog = await import(moduleUrl(catalogSource));
const powerAnimal = catalog.getDeck("power-animal-divine");
assert.ok(catalog.everydayDecks.includes(powerAnimal));
assert.equal(powerAnimal.complete, true);
assert.equal(powerAnimal.coverCard, "pd17");
assert.equal(catalog.cards.filter(card => card.deck === powerAnimal.slug).length, 78);
assert.equal(catalog.decks.some(deck => deck.slug === "power-animals"), false);
assert.equal(catalog.cards.some(card => card.deck === "power-animals"), false);
assert.equal(catalog.getCardByCode("pa05"), catalog.getCard("power-animals-dolphin"));
assert.ok(catalog.getCardByCode("pa05"), "Original sample QR codes still resolve");

// Coffee's existing catalogue position, link and QR code now resolve to a complete illustrated deck.
const coffee = catalog.getDeck("coffee");
assert.ok(catalog.everydayDecks.includes(coffee));
assert.equal(coffee.complete, true);
assert.equal(coffee.coverCard, "cf00");
for (const deck of catalog.decks.filter(deck => deck.complete)) {
  assert.equal(catalog.cards.filter(card => card.deck === deck.slug).length, deck.cardCount || 78, deck.slug);
  for (const item of deck.downloads || []) assert.ok(existsSync(resolve(root, "public/downloads", item.file)), item.file);
}
for (const card of catalog.cards) {
  for (const image of [card.image, card.thumbnail].filter(Boolean)) assert.ok(existsSync(resolve(root, "public" + image)), image);
}
assert.equal(coffeeData.length, 78);
assert.equal(catalog.cards.filter(card => card.deck === "coffee").length, 78);
assert.deepEqual(coffeeData.map(card => card.index), Array.from({ length: 78 }, (_, n) => n));
for (const suit of ["Major Arcana", "Wands", "Cups", "Swords", "Pentacles"]) {
  assert.equal(coffeeData.filter(card => card.suit === suit).length, suit === "Major Arcana" ? 22 : 14, `Coffee: ${suit}`);
}
assert.equal(catalog.getCardByCode("cf00"), catalog.getCard("coffee-the-first-sip"));
assert.equal(catalog.getCard("coffee-the-first-sip").name, "The Fool");
assert.equal(new Set(catalog.cards.map(card => card.code)).size, catalog.cards.length);
assert.equal(new Set(catalog.cards.map(card => card.slug)).size, catalog.cards.length);
const hashes = new Set();
for (const card of coffeeData) {
  assert.ok(card.name && card.subtitle && card.reading && card.shadow && card.action && card.keywords.length >= 3, card.code);
  for (const image of [card.image, card.thumbnail]) {
    const path = resolve(root, "public" + image);
    assert.ok(existsSync(path), image);
    assert.ok(statSync(path).size > 2000 && statSync(path).size < 500 * 1024, image);
  }
  hashes.add(createHash("sha256").update(readFileSync(resolve(root, "public" + card.image))).digest("hex"));
}
assert.equal(hashes.size, 78, "Each Coffee card must have unique artwork");
assert.ok(existsSync(resolve(root, "public" + coffee.back)));
assert.equal(coffee.downloads.length, 4);
for (const item of coffee.downloads) {
  const path = resolve(root, "public/downloads", item.file);
  assert.ok(existsSync(path), item.file);
  assert.ok(statSync(path).size > 10 * 1024 && statSync(path).size < 25 * 1024 * 1024, item.file);
}
const completeGallery = [...gallery, ...coffeeData.map(card => ({ ...card, deckName: coffee.name }))];
assert.equal(filterGalleryCards(completeGallery, "", "all", "all").length, 390);
assert.equal(filterGalleryCards(completeGallery, "", "coffee", "Major Arcana").length, 22);
assert.equal(filterGalleryCards(completeGallery, "", "coffee", "Cups").length, 14);
assert.equal(filterGalleryCards(completeGallery, "first sip", "coffee", "all")[0].code, "cf00");
assert.equal(filterGalleryCards(completeGallery, "three of cups", "coffee", "Cups")[0].code, "cf38");
console.log("Passed: current catalogue counts, all referenced images and PDFs, gallery filters, unique Coffee artwork, and original sample QR codes.");
