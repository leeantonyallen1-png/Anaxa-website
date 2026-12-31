# QA & Verification Report — Mardella Civil & Earthworks Pty Ltd (Civil Demo Portfolio)

*Audited 31 Dec 2026 (AWST). Deliverable folder: `/workspace/anaxa-portfolios/civil/`.*

## 1. Fictional Entity & Non-Conflict Verification
- **Company Name:** `Mardella Civil & Earthworks Pty Ltd` (slug: `mardella-civil`)
- **ABN Lookup / Web Search Check:** Searched `abr.business.gov.au` and general Australian web results for `"Mardella Civil"` and `"Mardella Earthworks"` — **0 matching registered Australian businesses** found. Does not reuse Redbank Civil or Saltbush Ridge Civil.
- **Obviously Fictional Identifiers:** `ABN 00 000 000 101 (fictional)`, `ACN 000 000 101 (fictional)`, `(08) 5550 0140 (fictional)`, `0491 570 142 (fictional)`, `estimating@mardellacivil.example.com.au`, `Lot 14 South Western Highway, Mardella WA 6125 (fictional)`.
- **Forbidden Content Audit:** 0 mentions of Lee Allen, 0 Atlas Copco / compressed-air / marine content, 0 Anaxa pricing mentioned inside demo documents, 0 fabricated testimonials, 0 tender wins, 0 client endorsements, 0 third-party ISO certifications claimed.

## 2. Page-by-Page Visual Inspection (All 8 PNGs Opened & Verified via Read)
All renders exported via `pdftoppm -png -r 194` at **1604 × 2269 px** (A4 portrait).

| Page PNG | Visual Check Result |
|---|---|
| `pages/before-1.png` | **PASS** — Believable ordinary Word/Canva-style cover: generic navy bar, plain Arial text, unrefined photo frame, buzzword Vision & Values box, clear fictional label in header and footer. |
| `pages/before-2.png` | **PASS** — Generic services bullet list, centred grader photo, vague 4-row project table with no values/dates/outcomes, clear fictional tag and footer. |
| `pages/before-3.png` | **PASS** — Unquantified plant bullets, vague "Zero Harm Culture" & "Fully Insured" claims with zero limits/expiries/hours, basic contact block, clean Page 3 of 3 footer. |
| `pages/after-1.png` | **PASS** — Bespoke Survey-Plan cover: custom Mardella Civil SVG logo, WA coordinates, fictional notice pill, sunlit 30t GPS excavator hero, 10-second Pre-Qual Snapshot (all 6 metrics & single-line refs), dark basalt bottom bar with crisp white-bordered QR code + live URL + estimating desk. |
| `pages/after-2.png` | **PASS** — Single-line running header, editorial overview + 4 sculptural KPI tiles (`$7.86M`, `100%`, `≤ 4 mm`, `5 Days`), 4 numbered capability pillars (`01`–`04`), full-bleed 3D GPS grader strip, all 3 operational differentiators + WA Service Corridor box, clean Page 2 of 5 footer (zero clipping after Iteration 2 polish). |
| `pages/after-3.png` | **PASS** — Deep basalt 4-KPI banner (`$7.86M`, `82,500 m³`, `2,020 m`, `0 Strikes`), 2 photo-led case studies (Byford `$2.62M`, LGA Drainage `$1.78M`) + 2 structured case studies (Mundijong `$2.04M`, Kwinana `$1.42M`), generic client descriptors, consent-based referee note, clean Page 3 of 5 footer. |
| `pages/after-4.png` | **PASS** — Golden-hour depot fleet photo with dark KPI overlay, hairline 8-row Owned Plant schedule summing to `16`, 2-column 6-item Verified Technical Competencies, Workforce bar chart summing to `26`, all 4 named Key Personnel with WA tickets, clean Page 4 of 5 footer (zero clipping after Iteration 2 polish). |
| `pages/after-5.png` | **PASS** — 24-month Safety Performance strip (`104,800` hrs, `0` LTI, `1` MTI, `0.0` LTIFR, `9.5` TRIFR, `0` strikes) with transparent denominator note, 7-row Fictional Compliance & Evidence Register (`Document-Reviewed` vs `Client-Supplied` badges, exact `DD MMM YYYY` expiries, honest non-certified ISO note), high-impact basalt back cover, small "Prepared by Anaxa" credit, clear fictional footer. |

## 3. QR Code Decode Test
- **Tool:** `cv2.QRCodeDetector().detectAndDecode()` run directly on the rendered full-page PNG `/workspace/anaxa-portfolios/civil/pages/after-1.png` (1604 × 2269 px).
- **Decoded Payload:** `https://anaxabids.com.au/live/mardella-civil` — **EXACT MATCH (PASS)**.

## 4. PDF Hyperlink & Annotation Audit (`pypdf`)
- **`before.pdf`:** 3 pages (`594.96 × 841.92 pts`, A4), 0 `/URI` annotations, 0 `file:///` links.
- **`after.pdf`:** 5 pages (`594.96 × 841.92 pts`, A4), **8 clickable `/URI` hyperlinks**, **0 `file:///` links**:
  - Page 1: `https://anaxabids.com.au/live/mardella-civil`, `mailto:estimating@mardellacivil.example.com.au`
  - Page 2: `https://anaxabids.com.au/live/mardella-civil`
  - Page 3: `https://anaxabids.com.au/live/mardella-civil`
  - Page 4: `https://anaxabids.com.au/live/mardella-civil`
  - Page 5: `mailto:estimating@mardellacivil.example.com.au`, `https://anaxabids.com.au/live/mardella-civil`, `https://anaxabids.com.au/`

## 5. Cross-Document Consistency Reconciliation Table

| Data Point | `content.json` | `before.pdf` | `after.pdf` / `after-master.html` | Status |
|---|---|---|---|---|
| Entity & ABN | Mardella Civil & Earthworks Pty Ltd · `ABN 00 000 000 101 (fictional)` | Matches | Matches | **PASS** |
| Founded | 2016 | 2016 | 2016 | **PASS** |
| Direct Workforce | 26 (`3+3+14+4+2 = 26`) | ~26 staff | 26 (`3+3+14+4+2 = 26`) | **PASS** |
| Owned Major Plant | 16 (`2+3+1+2+2+3+1+2 = 16`) | 16 units listed | 16 (`2+3+1+2+2+3+1+2 = 16`) | **PASS** |
| 4-Project Combined Value | `$7.86M` (`2.62+2.04+1.78+1.42`) | Same 4 projects (unquantified) | `$7.86M` (`2.62+2.04+1.78+1.42`) | **PASS** |
| Bulk Earthworks Volume | `82,500 m³` (`48,000 + 34,500`) | Unquantified | `82,500 m³` (`48,000 + 34,500`) | **PASS** |
| Stormwater RCP Installed | `2,020 m` (`1,180 + 840`) | Unquantified | `2,020 m` (`1,180 + 840`) | **PASS** |
| Safety (24-month rolling) | `104,800 hrs`, `0 LTI`, `1 MTI`, `9.5 TRIFR`, `0 strikes` | Unquantified ("Zero Harm") | `104,800 hrs`, `0 LTI`, `1 MTI`, `9.5 TRIFR`, `0 strikes` | **PASS** |
| Public Liability | `$20,000,000` exp `30 Sep 2027` (`Document-Reviewed`) | Unquantified ("Fully Insured") | `$20,000,000` exp `30 Sep 2027` (`Document-Reviewed`) | **PASS** |
| WA Workers' Comp | Statutory exp `30 Jun 2027` (`Document-Reviewed`) | Unquantified | Statutory exp `30 Jun 2027` (`Document-Reviewed`) | **PASS** |
| Contract Works / Plant / Motor | `$5M` CW / `$4.2M` Fleet / `$30M` Motor exp `30 Sep 2027` | Unquantified | `$5M` CW / `$4.2M` Fleet / `$30M` Motor exp `30 Sep 2027` | **PASS** |
| Verified As At | `31 Dec 2026` | N/A (undated legacy) | `31 Dec 2026` | **PASS** |

## 6. Golden-Rule & Fictional-Labelling Check
- **Golden Rule ("If you can swap the company name and it still makes sense, it fails"):** **PASS.** Document is anchored specifically to WA South-East Metro & Peel civil earthworks (Byford, Mundijong, Armadale–Kelmscott, Kwinana), Mardella depot on South Western Highway, NATA `≥ 98% MMDD` lot compaction, `≤ 4 mm` 3D GPS final-trim grading, ADAC XML as-constructed handover, RAV-rated pavements, and BYDA utility proving.
- **Fictional Labelling:** `Fictional illustrative deliverable — no real client data` appears visibly on **every page** of `before.pdf` (Pages 1–3), **every page** of `after.pdf` (Pages 1–5), `content.json`, `improvements.md`, and `master/README.md`.

## 7. Review Fixes (31 Dec 2026)
- Replaced both contact numbers with ACMA-reserved fictitious numbers: landline (08) 5550 0140 and mobile 0491 570 142.
- Changed the four case-study values to $2.62M (Byford), $2.04M (Mundijong), $1.78M (Armadale–Kelmscott drainage) and $1.42M (Kwinana), totalling $7.86M. No previous phone numbers or case-study values remain in the deliverables.
- Page 1 hero kicker is now white, 8.2 pt text over a darker gradient.
- Re-rendered both PDFs and all eight page PNGs. Opened and visually checked the five changed pages: before-3, after-1, after-2, after-3 and after-5. Before-1, before-2 and after-4 are pixel-identical to the previous renders. QR decoding and link checks were re-run with the same results recorded above.
