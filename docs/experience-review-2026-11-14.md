# Mystery Tarot: reading experience and measurement review

## Editorial brief applied

Use the perspective of a frontend UX engineer and conversion copywriter specializing in accessible tarot experiences and privacy-conscious measurement. Write with calm confidence: elegant, mysterious, welcoming, and grounded. Treat cards as creative prompts for reflection. Keep the visitor in control; avoid predictions, fear-based selling, and claims that data cannot support.

## This release

- Clarifies the homepage invitation and the free, account-free reading/PDF offer.
- Introduces three reading steps: choose, draw/reveal, reflect.
- Moves focus and scrolls to the newly drawn reading; respects reduced-motion preferences.
- Clarifies optional questions and device-local journal storage, with descriptions associated with the input fields.
- Uses 16px reading inputs on small screens and adds visible keyboard focus for notes.
- Labels visitor counts as estimates and explains that test visits may be included.
- Preserves card artwork/data, draw selection, downloads, enquiry processing, owner access, and the existing collector. No new analytics provider, collection scope, or collection setting is included.

## Verified measurement evidence

The production D1 `page_views` table was read through the authorized Sites connector on 2026-11-14, finishing at approximately 15:25 UTC (10:25 Eastern). Pagination reached the end. Deduplicating by event ID yielded **358 observed pageviews**, dated October 23 through November 14, 2026. This was a changing, paginated data source, not a transactionally consistent snapshot; treat this as an observed count, not a guaranteed exact current total.

For November 14, the retrieved records show **3 pageviews and 2 estimated daily visitors**. These are not verified people, customers, or sales. Records have no QA marker, so testing cannot be separated from genuine traffic. Public browser checks during this review may contribute to the existing counter. No historical counts before the first retained record can be established from these rows.

The collector derives a daily identifier from a secret, connection address and browser user-agent. Daily estimates cannot be summed to calculate unique people over multiple days. Raw connection addresses and user-agent strings are not stored in this table. Public paths, times, referral hostnames and country codes are stored; reading questions, journal notes, enquiry contents, query strings and hashes are not included in the analytics record.

Source inspection and existing tests confirm GPC/DNT checks, common-bot filtering, signed-in owner exclusion, protected dashboard access, duplicate suppression, and 90-day cleanup on accepted collection requests. This does not independently establish that every browser request is collected or that anonymous QA is excluded.

## Privacy improvements proposed for a separate, approved change

1. Add an explicit optional statistics choice with withdrawal; continue honoring GPC/DNT. Block collection until consent is given, and fail closed when a choice cannot be stored.
2. Add an explicit QA exclusion and production-host restriction. Verify exclusions without writing test events to production.
3. Limit measurement to a small allowlist of public discovery pages. Exclude the reading experience, individual card paths and all journals, enquiries, owner pages and account routes. Do not add question, draw, journal, identity or custom-event tracking.
4. Reduce stored detail: omit country and referral host, use coarse daily aggregates where practical, send collection requests with `referrerPolicy: "no-referrer"`, and review a shorter retention period. Cleanup currently runs when an event is accepted, so it does not guarantee deletion on an otherwise idle site.
5. Show the exact implementation and reporting tradeoffs for owner approval before deploying any collection changes. Do not add a second analytics provider.

The current collector runs without an explicit statistics opt-in. Its private-reading inputs remain local, but it records public reading/card page paths. The proposed improvements above are recommendations only and are not activated by this release.

## Validation

- All 28 existing automated tests passed, including draws, PDF metadata, responsive artwork, enquiries and visitor privacy/access controls.
- TypeScript validation passed.
- Catalogue/image/PDF/QR preservation check passed.
- Production build passed.
- Browser preview verified the homepage and reading copy, one-card reveal, three-card draw/reveal, focus movement, and local journal save confirmation. Desktop layout showed no horizontal overflow. Small-screen rules were inspected; device-specific visual testing was not performed.

