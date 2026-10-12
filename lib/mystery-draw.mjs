export function drawMysteryCards(pool, count, mixed, random = Math.random) {
  const shuffle = items => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  if (!mixed) return shuffle(pool).slice(0, count);
  const groups = new Map();
  for (const card of pool) {
    if (!groups.has(card.deck)) groups.set(card.deck, []);
    groups.get(card.deck).push(card);
  }
  const result = shuffle([...groups.values()]).slice(0, count)
    .map(group => group[Math.floor(random() * group.length)]);
  if (result.length < count) {
    const used = new Set(result.map(card => card.code));
    result.push(...shuffle(pool.filter(card => !used.has(card.code))).slice(0, count - result.length));
  }
  return result;
}
