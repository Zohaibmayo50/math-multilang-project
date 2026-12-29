# Content Debt

Tracks the completion state of per-number content (`lib/number-content-*.ts`)
across all 12 locales. Each locale file exports 7 fields per number 1-100:
`meanings`, `importance`, `patterns`, `mistakes`, `strategies`,
`realLifeExamples`, `funFacts`. Missing entries fail gracefully in the UI
(the section is hidden), so gaps are a content-completeness issue, not a
bug — but they make thinner pages for SEO/UX purposes.

See the phase plan in [README.md](README.md#-content-completion-roadmap)
for the order this is being worked in.

## Status by language (as of 2026-09-14)

| Locale | meanings | importance | patterns | mistakes | strategies | realLifeExamples | funFacts | Notes |
|---|---|---|---|---|---|---|---|---|
| en | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 67/100 (by design) | 100/100 ✅ | Fixed 2026-09-14: added meanings 21-100, mistakes/strategies #3 |
| es | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 67/100 (by design) | 100/100 ✅ | No known issues |
| tr | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 67/100 (by design) | 100/100 ✅ | No known issues |
| de | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 67/100 (by design) | 100/100 ✅ | Rewritten after Spanish contamination (2026-07-30). NEEDS NATIVE-SPEAKER SPOT-CHECK. |
| fr | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 67/100 (by design) | 100/100 ✅ | Rewritten after Spanish contamination (2026-07-30). NEEDS NATIVE-SPEAKER SPOT-CHECK. |
| uk | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 67/100 (by design) | 100/100 ✅ | Core fields rewritten/completed 2026-07-30 to 2026-09-14; realLifeExamples/funFacts backfilled 2026-09-14. NEEDS NATIVE-SPEAKER REVIEW. |
| id | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 100/100 ✅ | 67/100 (by design) | 100/100 ✅ | Full content added 2026-07-30; realLifeExamples/funFacts backfilled 2026-09-14. Native review recommended. |
| cs | 20/100 ❌ | 3/100 ❌ | 3/100 ❌ | 2/100 ❌ | 2/100 ❌ | 67/100 (by design) | 100/100 ✅ | Core content is a stub — only numbers 1-3 written, rest marked "Pattern established for translation." |
| fi | 20/100 ❌ | 3/100 ❌ | 3/100 ❌ | 2/100 ❌ | 2/100 ❌ | 67/100 (by design) | 100/100 ✅ | Same stub state as cs. |
| pl | 12/100 ❌ | 3/100 ❌ | 3/100 ❌ | 2/100 ❌ | 2/100 ❌ | 67/100 (by design) | 100/100 ✅ | Same stub state as cs/fi; meanings even thinner (only 1-12). |
| pt | 20/100 ❌ | 3/100 ❌ | 3/100 ❌ | 2/100 ❌ | 2/100 ❌ | 67/100 (by design) | 100/100 ✅ | Same stub state as cs/fi. |
| sv | 20/100 ❌ | 3/100 ❌ | 3/100 ❌ | 2/100 ❌ | 2/100 ❌ | 67/100 (by design) | 100/100 ✅ | Same stub state as cs/fi. |

`realLifeExamples` at "67/100 (by design)" means the same 33 numbers
(34, 37, 41, 43, 47, 49, 53, 56, 58, 61-63, 67-69, 71, 73, 74, 77, 79,
81-85, 87, 89, 91, 93, 94, 96-98) are intentionally left without a
real-life example across en/es/tr/de/fr/cs/fi/pl/pt/sv — this is a
consistent, shared pattern, not a gap to fix.

## Outstanding items

1. **cs/fi/pl/pt/sv core content** (Phase 3-7) — importance/patterns/
   mistakes/strategies essentially unwritten past numbers 1-3, meanings
   incomplete. ~2,000 entries needed across 5 languages.
2. ~~**uk/id realLifeExamples + funFacts** (Phase 2)~~ — done 2026-09-14.
   Both locales now match the shared 67/100 realLifeExamples pattern and
   100/100 funFacts, same as the other complete languages.
3. **Native-speaker review** — outstanding for de, fr, uk, id. Content is
   AI-authored; no native speaker has signed off yet.
4. **Native-speaker review for cs/fi/pl/pt/sv** will also be needed once
   Phase 3-7 content is written, given past contamination incidents in
   de/fr when AI-generated without careful isolation between languages.

---
Last updated: 2026-09-14
