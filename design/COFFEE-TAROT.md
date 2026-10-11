# Coffee Tarot - 1950s Pop Art Edition

78 original illustrated fronts, a matching back, and a coffee-inspired upright reading, shadow reading and reflection for every card. Traditional tarot names and the standard 22 + 14 + 14 + 14 + 14 structure are preserved.

The catalogue uses The Fool / The First Sip (`cf00`) as its illustrated cover. The existing `/pages/deck/coffee` page, `/pages/card/coffee-the-first-sip` reading and `/c/cf00` QR route continue to work. Coffee Tarot remains in its original everyday catalogue position.

## Visual direction

1950s diner advertising and pop art: cherry red, turquoise, butter yellow, cream paper, espresso ink, halftone dots and bold contours. Coffee ritual scenes provide the narrative. Wands appear as cinnamon stirrers, Cups as coffee cups, Swords as silver spoons, and Pentacles as coffee tokens.

Illustrations were made with the **built-in image-generation tool**. The cover and matching back were generated individually. Thirteen six-card print-sheet assets contain the full deck; sheet cells were separated and converted to WebP without changing their illustrations. Any corrected individual cards are recorded alongside the final prompt set.

Sheet row joins were checked individually before extraction so each card retains its frame without a neighboring card's number badge. The assembly script records these source boundaries.

## Assets and prompts

- Card artwork and thumbnails: `public/images/coffee/cf00.webp` through `cf77.webp`, plus `cf00-thumb.webp` through `cf77-thumb.webp`.
- Matching back: `public/images/coffee/coffee-popart-back.webp`.
- Original card briefs, full prompt set and tool provenance: [coffee-popart-prompts.json](coffee-popart-prompts.json).
- Public card records: `lib/coffee-card-data.json`.
- Card data authoring source: `scripts/coffee-tarot-spec.py`.
- Asset and PDF assembly: `scripts/assemble-coffee-tarot.py`.

All paths are relative to the website checkout.

## Downloads

- `public/downloads/Coffee_Tarot_1950s_Full_Deck.pdf`: 78 individual fronts and the common back, with bookmarks.
- `public/downloads/Coffee_Tarot_1950s_US_Letter.pdf`: 13 front/back sheet pairs and print instructions.
- `public/downloads/Coffee_Tarot_1950s_A4.pdf`: the same deck laid out for A4 paper.
- `public/downloads/Coffee_Tarot_1950s_Reading_Guide.pdf`: all 78 upright readings, shadow readings and reflection questions, plus print instructions.

Print at 100% / Actual size. Finished cards measure 2.5 x 3.75 inches (63.5 x 95.25 mm). Test a duplex sheet pair before printing the whole deck.

## Verification

`node scripts/check-cosmic-cards.mjs` checks all five complete decks, every Coffee image, unique artwork, suit counts, catalogue positions, original QR codes and all downloads. The assembly script checks PDF page counts, sizes, image dimensions and reading-block layout. PDF pages are rendered for visual review before publication.
