const kinds = new Set(["club", "product", "event", "contact", "updates"]);
const detailKeys = new Set(["cards", "deckMode", "decks", "design", "sealName", "eventDate", "tone"]);
export function validateEnquiry(input, today = new Date()) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Please complete the form.");
  const clean = (value, max) => typeof value === "string" ? value.trim().slice(0, max + 1) : "";
  const kind = clean(input.kind, 20), name = clean(input.name, 100), email = clean(input.email, 254).toLowerCase();
  const message = clean(input.message, 2000), product = clean(input.product, 120);
  if (!kinds.has(kind)) throw new Error("Choose a valid request type.");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.requestId || "")) throw new Error("Reload the page and try again.");
  if (name.length < 2 || name.length > 100) throw new Error("Enter your name (2–100 characters).");
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address.");
  if (message.length > 2000 || product.length > 120) throw new Error("Your message is too long.");
  if (kind === "contact" && message.length < 10) throw new Error("Please add a message of at least 10 characters.");
  if (input.consent !== true) throw new Error("Please agree to being contacted about this request.");
  if (!input.details || typeof input.details !== "object" || Array.isArray(input.details)) throw new Error("Check your selections.");
  const details = {};
  for (const [key, value] of Object.entries(input.details)) {
    if (!detailKeys.has(key) || typeof value !== "string" || value.length > 500) throw new Error("Check your selections.");
    details[key] = value.trim();
  }
  if (kind === "club") {
    if (!["1", "3", "5"].includes(details.cards) || !["mix", "pick"].includes(details.deckMode)) throw new Error("Choose your club plan.");
    if (details.deckMode === "pick" && !details.decks) throw new Error("Choose at least one deck.");
  }
  if (kind === "event") {
    if (!["10", "25", "50", "100"].includes(details.cards)) throw new Error("Choose a pack size.");
    const earliest = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + 10));
    const parsed = new Date(`${details.eventDate}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(details.eventDate || "") || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== details.eventDate || parsed < earliest) throw new Error("Choose an event date at least 10 days away.");
  }
  return { id: input.requestId, kind, name, email, product, message, details };
}
