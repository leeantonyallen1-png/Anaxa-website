# Independent Design & Evidence Review 1 — Banded Ridge Mining Services (v2)

**Document:** `/workspace/anaxa-portfolios/v2/mining/after.pdf` (6 pages, A4)
**Reviewer:** independent design and evidence review (not the builder). Files were not edited.
**Date:** 31 Dec 2026 (AWST)
**Standard:** `DESIGN-STANDARD.md` 100-point rubric; fictional-demo rules in `BRIEF.md`; owner direction of 31 Dec 2026.
**Fact source:** `/workspace/anaxa-portfolios/mining/content.json` (v1).

## Verdict

**Total: 78 / 100 — FAIL**

Pass requires 90 or more and zero unresolved evidence, privacy or critical design failures. The score is below 90. Evidence and privacy are clean. The critical design failure is cross-portfolio sameness: this brochure shares its cover system, interior chrome, type genre and ledger language with the parallel Mardella civil redesign, so changing the company name and accent would leave a document that still reads as the same Anaxa template family.

The rebuild does meet the owner's item-level direction for Banded Ridge: hazard tape, cut-corner KPI boxes and repetitive service cards are gone; the cover is clean and photo-led; detailed insurance is on page 6; the mobilisation story is on page 2. That is not the same as being genuinely distinct from the other two v2 portfolios.

## What was inspected

- Every supplied A4 render (`pages/after-1.png` … `after-6.png`) and every phone render (`pages/phone-after-1.png` … `phone-after-6.png`).
- PDF re-rendered with `pdftoppm -r 150`. The 150 dpi renders match the supplied A4 pages (same composition, type and crops; pixel differences are resampling only).
- Text span sizes measured with PyMuPDF.
- v1 vs v2 `content.json`, PDF text, QR decode, link annotations, font embedding, and `master.zip`.
- Page-by-page comparison with `/workspace/anaxa-portfolios/v2/civil/` and `/workspace/anaxa-portfolios/v2/shutdown/`.
- Master reproduced with headless Chrome from the unzipped bundle. The reproduction is pixel-identical to `after.pdf` on all 6 pages.

## Rubric

| Category | Weight | Score | Justification |
|---|---:|---:|---|
| Creative distinctiveness & brand fit | 20 | **12** | Internally coherent "Ironstone Monograph": strata wordmark, oxide accent, daylight pit cover, mobilisation narrative. Owner's removals are done. Against the other v2 demos it is not a different design system. Cover ingredients match Mardella (warm paper, transitional serif headline, full-bleed site photo, hairline proof line of facts, small QR). Interior pages share the same running header, letterspaced accent eyebrow, serif section title and hairline ledger. See sameness section. |
| Editorial layout & typography | 20 | **15** | No clipping or overlaps. Margins are consistent (~16 mm) except the page 6 live URL, which runs to about 5 mm from the right edge but is not clipped. Hierarchy is clear and pages are not boxed-card layouts. Deductions: running text below 9.5 pt (page 2 mobilisation steps 8.8 pt; page 3 capability copy 9.49 pt; page 4 outcome bullets 9.3 pt; page 5 personnel bios 8.4 pt); captions and footers at 7.5–7.8 pt, under the 8 pt caption floor; cover has a large empty band between the proof line and the footer; page 6 has a similar empty band above the contact block; page 3 uses a 2×2 numbered capability set; page 2 uses four equal timeline columns; page 6 closes on three columns. |
| Imagery | 10 | **8** | Cover pit photograph is stronger and daylight, as requested. Interior crops are deliberate and every image is labelled illustrative. All six photographs are AI-generated (IPTC trained-algorithmic-media metadata). They are plausible, but the pre-start muster is glossy and stock-like, and the cover and page 4 both repeat the grader-plus-water-cart pairing. No real company logos visible. |
| Copy quality & specificity | 15 | **12** | Mostly specific and written for mine procurement: yards, 300 km from parts, Schedule 26, 94.2% vs 96.1% scopes, 11-day mobilisation. Weaknesses: page 2 opens on the same "rarely … They … when …" construction as Vernier; page 3 headline "Four practical site scopes" parallels Mardella's "Four core civil disciplines"; the Darren Kellett pull-quote is attributed as "Operational model overseen by…", which does not say he said it; "backed by owned iron" is slogan copy; CS-02 and CS-03 reuse the same em-dash outcome list. |
| Evidence accuracy & consistency | 20 | **19** | Structured v1 facts are unchanged in v2 `content.json` (workforce, plant, competencies, projects, insurances, safety, evidence, contact, people, fleet availability, key metrics). Overview wording changed but adds no new figures. PDF reconciles: 38+9+6+5+4+2 = 64; fleet 4+6+5+4+3+6 = 28; $4.85M+$3.90M+$2.70M = $11.45M; 75,600+60,480+24,000 = 160,080; 144,960+15,120 = 160,080; 144,960+151,040 = 296,000; TRIFR 1×1,000,000/296,000 = 3.38; 2025 TRIFR 6.94. Workers' comp is Statutory (WA). Insurance amounts, expiries, references and Document-Reviewed / Client-Supplied status match v1. Phone +61 8 0000 0200, tenders@bandedridgemining.example.au, fictional ABN/ACN. Fictional label on every page. No testimonials, tender wins, endorsements or genuine-looking certifications. One point off for the pull-quote attribution, which presents company prose as a quotation without a clear speaker line. |
| Procurement usability | 10 | **8** | A buyer can find positioning on the cover, mobilisation on page 2, fleet on page 3, projects on page 4, people and safety denominators on page 5, and insurance, evidence status and contacts on page 6. QR is present and discreet. Deduction: the QR destination `https://anaxabids.com.au/live/banded-ridge-mining` currently returns HTTP 404 (same for the civil and shutdown demo URLs; `/live/redbank-civil` returns 200). Phone-width tables on pages 5 and 6 need zoom. |
| Technical | 5 | **4** | Both QR codes decode from the A4 renders and the 150 dpi re-renders to `https://anaxabids.com.au/live/banded-ridge-mining`. QR size about 19.3 × 19.6 mm, discreet. Link annotations: page 1 live URL (text + QR); page 6 mailto, live URL (QR and wrapped text) and `https://anaxabids.com.au/`. No `file:///` links. All 8 fonts embedded and subset. `master.zip` opens (12 files) and reproduces the PDF exactly. Deduction: phone renders of the QR (390 px wide) are too soft to decode, and the live destination is 404. |
| **Total** | **100** | **78** | **FAIL** |

## Type-size findings (PyMuPDF)

Standard: body 10–11 pt; running text never below 9.5 pt; captions/tables minimum 8 pt.

| Page | Element | Size | Assessment |
|---|---|---:|---|
| 1 | Logo subline "MINING SERVICES" | 5.92 pt | Logo artwork, but very small |
| 1 | Photo caption | 7.50 pt | Below 8 pt caption floor |
| 1 | Fictional notice, QR caption, footer lines | 7.99–8.20 pt | Footer/notice; footer is under 8 pt |
| 1 | Proof-line labels | 9.00 pt | Labels beside 11 pt figures; acceptable as labels |
| 1 | Deck | 10.50 pt | OK |
| 2–6 | Running footer | 7.80 pt | Below 8 pt |
| 2 | Photo caption | 7.99 pt | At floor |
| 2 | Mobilisation step descriptions | 8.80 pt | Running instructional text, below 9.5 pt |
| 2 | Mobilisation note | 9.00 pt | Below 9.5 pt |
| 2 | Body narrative | 10.00–11.80 pt | OK |
| 3 | Capability descriptions and intro | 9.49 pt | Running text, just below 9.5 pt |
| 3 | Fleet table | 8.70 pt | Table, OK |
| 3 | Availability footnote | 8.20 pt | Footnote, OK if treated as caption |
| 4 | Case-study outcome bullets | 9.30 pt | Running text, below 9.5 pt |
| 4 | Case narrative | 9.60–9.70 pt | OK, slightly under the 10 pt aim |
| 5 | Personnel bios | 8.40 pt | Profile prose, below 9.5 pt |
| 5 | Table headers | 7.50 pt | Below 8 pt |
| 5 | Workforce, competency and safety tables | 8.20–8.70 pt | Tables, OK |
| 6 | Table headers | 7.80 pt | Below 8 pt |
| 6 | Insurance and evidence tables | 8.70 pt | OK |
| 6 | Contact block | 9.00 pt | Contact details, slightly small |

No text is clipped. Phone renders are legible for headlines and body at a glance, but table text and the QR are soft at 390 px.

## Evidence reconciliation

| Check | Result |
|---|---|
| Workforce 64 = 38 + 9 + 6 + 11 (5 + 4 + 2) | Match, page 5 |
| Fleet 28 = 4 + 6 + 5 + 4 + 3 + 6 | Match, page 3 |
| Projects $11.45M = $4.85M + $3.90M + $2.70M | Match, page 4 |
| Project hours 160,080 = 75,600 + 60,480 + 24,000 | Match, page 4 |
| 144,960 in 2025–2026 + 15,120 in Jul–Dec 2024 = 160,080 | Match |
| Company hours 296,000 = 144,000 + 152,000 = 144,960 + 151,040 | Match, page 5 |
| TRIFR 3.38 = 1 × 1,000,000 / 296,000 | Match |
| 2025 TRIFR 6.94 = 1 × 1,000,000 / 144,000 | Match |
| Availability 94.2% fleet-wide (28 units, 2026) vs 96.1% (7 machines, BR-CS-01) | Both scoped correctly |
| Insurance: PL $20,000,000 exp. 30 Sep 2027 Document-Reviewed; WC Statutory (WA) exp. 30 Jun 2027 Document-Reviewed; Mobile Plant $15,000,000 exp. 30 Sep 2027 Document-Reviewed; PI $5,000,000 exp. 30 Sep 2027 Client-Supplied | Match v1 |
| Evidence register references and expiries | Match v1 |
| Contact, people, yards | Match v1 |
| Fictional labelling | Present on all 6 pages |
| Testimonials / tender wins / endorsements / genuine certifications | None. Page 4 states no endorsements or tender wins are implied. WAHVA is a fictional evidence record marked Document-Reviewed, reference "(fict.)". |
| Real mining company names | None found |
| Lee Allen / pricing / GST wording | None |

v2 `content.json` differs from v1 only in brand, file paths, improvements copy and overview wording. No material fact changed.

## Technical record

- QR page 1 and page 6, A4 and 150 dpi: `https://anaxabids.com.au/live/banded-ridge-mining`.
- QR on phone renders: not decodable (modules blurred at 390 px).
- Live URL HTTP status: **404**. Not a false statement in the PDF, but the credentials companion is not live. Do not publish or hand over until it returns 200 and the QR is retested.
- Fonts: Source Serif Pro and Source Sans Pro, embedded, subset, Unicode.
- `master.zip`: valid; contains `master/after.html`, logos, QR, README and `photos/`. Relative image paths resolve. Chrome print of the extracted master matches `after.pdf` pixel-for-pixel.

## Required fixes

1. **Whole document — cross-portfolio sameness (critical).** Redesign so Banded Ridge does not share the Mardella system. Do not solve this with a new accent colour. Required divergence:
   - **Cover concept:** abandon photo-plus-serif-headline-plus-hairline-proof-line-plus-small-QR. Use a mining-specific cover: for example a full-bleed pit photograph with the wordmark and a single positioning line set into the image, and no four-fact proof rule; or a typographic cover built around the mobilisation sequence, with the photograph as a vertical strip rather than a full-width band. Keep the QR discreet, but do not park it in the same bottom-right credentials cluster.
   - **Type genre:** Source Serif Pro plus Source Sans Pro is the same transitional-serif editorial pairing as Mardella's Newsreader plus IBM Plex Sans. Move to a different genre suited to a resources contractor, such as a sturdy grotesque or a slab for headings, with a text face that is not the shared editorial serif.
   - **Grid and page rhythm:** drop the repeated interior header (section number + title left, company name right, hairline). Give pages different structures: a mobilisation page that reads as a vertical sequence or a route, not four equal columns; a fleet page that is not a 2×2 numbered capability set above a ledger; a track-record page that is not a lead feature over a two-column split with dash bullets.
   - **Image treatment:** stop using the same warm daylight full-bleed band and italic "Illustrative photography" caption style. Use harder crops, a duotone or deeper ironstone grade, or documentary crops with captions in the margin rail.
   - **Palette:** the warm alabaster ground `#F9F7F3` is the same family as Mardella's warm paper. Shift the ground and ink relationship, not just the accent.
2. **Page 3 — capability copy at 9.49 pt.** Raise the four capability descriptions and the short intro to at least 10 pt. Cut words rather than shrink.
3. **Page 2 — mobilisation steps at 8.8 pt, and four-column layout.** Set the step descriptions at 10 pt or more. Replace the four equal columns with a vertical or staggered sequence so the text can be larger and the page does not read as a repeated column row.
4. **Page 4 — outcome bullets at 9.3 pt.** Raise to at least 10 pt. Vary the outcome treatment between BR-CS-02 and BR-CS-03 instead of repeating the same dash list.
5. **Page 5 — personnel bios at 8.4 pt.** Raise bios to at least 9.5 pt, preferably 10 pt. If space is short, shorten the ticket lists.
6. **Captions, footers and table headers below 8 pt.** Raise photo captions (7.5 pt on the cover), running footers (7.8 pt) and table headers (7.5 pt on page 5, 7.8 pt on page 6) to at least 8 pt.
7. **Page 1 — empty lower band.** Close the large gap between the proof line and the footer, or replace that zone with a different cover composition (see fix 1). Do not fill it with more proof tiles.
8. **Page 6 — empty band and three-column close.** Tighten the gap above the contact block and avoid the three-column contact / yards / QR arrangement. Keep the right margin of the wrapped live URL consistent with the ~16 mm side margin.
9. **Page 2 — pull quote.** Either attribute it clearly as a statement by Darren Kellett, or set it as unquoted company prose. Do not leave a quotation whose attribution says only that he oversees the model.
10. **Page 2 — shared opening rhetoric.** Rewrite "Remote mine sites rarely lose shifts because a contractor lacked equipment on paper. They lose shifts when…" so it does not follow Vernier's "Fixed-window plant outages rarely slip… They slip when…".
11. **Page 3 — headline.** Replace "Four practical site scopes, backed by owned iron." It echoes Mardella's "Four core civil disciplines" and "owned iron" is slogan language.
12. **Before publication — live credentials page.** `https://anaxabids.com.au/live/banded-ridge-mining` returns 404. Publish the labelled living page, then re-decode both QR codes and click every link. Also supply phone renders sharp enough that the QR can be decoded, or note that phone previews are for reading only.
13. **Imagery (non-blocking but recommended).** Differentiate the cover and page 4 so both are not grader-plus-water-cart scenes, and replace the glossy pre-start muster if a less stock-like illustrative photograph is available. Keep the illustrative label.

## Cross-portfolio sameness

The suspicion is substantially right, with one difference in cover order.

**Covers**

| | Banded Ridge (mining) | Mardella (civil) | Vernier (shutdown) |
|---|---|---|---|
| Ground | Warm alabaster | Warm off-white paper | Cool white / navy |
| Headline | Source Serif Pro | Newsreader serif | Space Grotesk, heavier and cooler |
| Photo | Full-bleed pit photo on top, logo overlaid | Full-width photo in the middle, headline above | Full-bleed photo at the bottom |
| Proof | One hairline line, four facts separated by pipes | Bottom facts with rules, plus QR | Hairline proof line of three facts, above the photo |
| QR | Small, bottom right | Small, in the proof band | Small, on the photo |

Mining and civil are the same cover family: warm paper, editorial serif, one large site photograph, a hairline proof line, a small QR. Mining puts the photograph first, which is a real but insufficient difference. Shutdown is more distinct in palette, type and photo placement, but still uses the headline-plus-proof-line-plus-discreet-QR brochure pattern.

**Interiors**

- All three use a thin running header: section number and title, company name, hairline underneath.
- All three use small letterspaced accent eyebrows and a serif or clean display section title.
- Mining page 3 and Mardella page 2 both present four numbered capabilities in a 2×2 arrangement under a "Four …" headline.
- Plant, workforce, safety and insurance are hairline ledgers in all three.
- Back pages combine an insurance/evidence table with a contact block and a small QR.
- Shutdown is the least similar interior because of the turnaround Gantt and cooler technical styling. Mining and civil share the warm editorial ledger look.

**Copy**

- Mining page 2: "Remote mine sites rarely lose shifts because a contractor lacked equipment on paper. They lose shifts when…"
- Shutdown page 2: "Fixed-window plant outages rarely slip during routine mechanical work. They slip when…"
- Mining and civil both disclose "1 MTI … minor hand laceration…". That can be coincidence in fictional safety notes, but the sentence pattern is the same.
- "Four practical site scopes" / "Four core civil disciplines".

**How this document should diverge**

Make Banded Ridge feel like a resources field document or a mine-services monograph with its own architecture: a photo-dominant or sequence-dominant cover without the shared proof rule; a non-serif heading voice; a vertical mobilisation narrative; fleet evidence as a schedule with a different reading order; case studies that do not sit as a magazine lead over two dash-bullet columns; and a closing page that is not a three-column contact strip under two ledgers. Until that is done, the set will still look like one template in three colourways.

## Pass conditions for the next review

Re-review after fixes 1–11. Pass only at 90/100 or above, with the three portfolios visibly different in cover concept, grid, type genre and page rhythm, running text at or above 9.5 pt, captions and tables at or above 8 pt, and the live credentials URL returning 200 before any publication.
