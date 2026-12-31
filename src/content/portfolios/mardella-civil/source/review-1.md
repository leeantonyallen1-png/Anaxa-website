# Independent Design & Evidence Review 1 — Mardella Civil & Earthworks (v2)

**Reviewer:** independent (not the builder). Review only; no source files were edited.  
**Date:** 31 Dec 2026 (AWST)  
**Document:** `/workspace/anaxa-portfolios/v2/civil/after.pdf` (6 pages, A4)  
**Fact source:** `/workspace/anaxa-portfolios/civil/content.json` (v1)  
**Standard:** `/workspace/anaxa-portfolios/DESIGN-STANDARD.md` 100-point rubric; fictional-demo rules in `/workspace/anaxa-portfolios/BRIEF.md`.

## Verdict

**Total: 85 / 100 — FAIL**

Pass requires 90 or more and zero unresolved evidence, privacy or critical design failures. The score is below 90. There is no fabricated evidence, no privacy breach and no clipping, but the type-size breaches and the remaining dashboard-style statistic rows are unresolved design failures against the mandatory standard.

The redesign is a clear step up from v1: the six-cell compliance grid, floating badges and graph-paper ground are gone, the cover reads as a brochure, and the Newsreader / IBM Plex Sans pairing with the warm limestone palette is specific to Mardella. It is not yet a 90.

## What was inspected

- All six supplied A4 renders (`pages/after-1.png` … `after-6.png`) and all six phone renders (`pages/phone-after-1.png` … `phone-after-6.png`), opened visually.
- PDF re-rendered independently at 150 dpi (`pdftoppm`) and at 200 dpi for crops. Supplied A4 renders match the PDF (mean pixel difference 2.9–5.5, consistent with resampling; no content difference).
- Font sizes measured from PDF text spans (PyMuPDF).
- QR decoded with OpenCV on the supplied renders and on a 300 dpi re-render.
- Link annotations, font embedding, `master.zip` integrity, and a fresh Chrome print of the editable master.
- Compared with v1 civil, and with v1 and v2 of Banded Ridge (mining) and Vernier (shutdown).

## Rubric

| Category | Score | Justification |
|---|---:|---|
| Creative distinctiveness & brand fit | 16 / 20 | Distinct serif monograph, warm limestone/jarrah/laterite palette, Mardella wordmark leads, Anaxa only as a page 6 credit. Not a recolour of the siblings. Deductions: the cover proof line (three hairline-separated facts + QR) is the same device used on the Banded Ridge v2 and Vernier v2 covers; page 2's numbered 01–04 two-by-two "Four core civil disciplines" repeats Banded Ridge v2 page 3's "Four practical site scopes"; page 4's four-figure strip is the v1 Mardella KPI bar redrawn without the dark fill. |
| Editorial layout & typography | 15 / 20 | Varied page compositions, consistent 16 mm side margins (text left edge 45.4 pt on every page), no clipping, no card grids, no pills, no hazard stripes. Deductions: running text below 9.5 pt on page 5; captions, table headers, personnel ticket lines and the cover colophon below the 8 pt caption/table minimum; ledger cells wrap so a single word ("early", "strikes", "days", "NCRs") sits on its own line; page 6 contact copy breaks as "self-" / "performed" and "schedule-of-" / "rates"; page 3 caption leaves "photography." alone; statistic rows on pages 4 and 6 still read as dashboard metrics. |
| Imagery | 8.5 / 10 | Strong sunlit WA earthworks photographs, carefully cropped, each labelled illustrative. Page 5 depot photograph is inset rather than full-bleed and slices the excavator booms at the top of the band. Page 4 is intentionally photo-free, which is acceptable for a ledger page. |
| Copy quality & specificity | 13 / 15 | Specific civil facts, constraints and outcomes; case studies are structured differently (narrative + outcome list; constraint / execution; scope paragraph + outcome list). Deductions: "Proven delivery…" is generic; "handover certainty" and "zero-strike service discipline" are slightly slogan-like; outcome lists on pages 3 and 4 all use the same bold-lead dash pattern. No "committed to excellence", no testimonials, no tender wins. |
| Evidence accuracy & consistency | 18.5 / 20 | v1 fact fields in v2 `content.json` are unchanged (people, workforce, plant, competencies, projects, insurances, safety, evidence, contact, ABN/ACN, verified date, live URL). PDF matches those facts, including phones (08) 5550 0140 and 0491 570 142, email, depot, insurance amounts and DD MMM YYYY expiries, Document-Reviewed vs Client-Supplied. $2.62M + $2.04M + $1.78M + $1.42M = $7.86M. 48,000 + 34,500 = 82,500 m³. 1,180 + 840 = 2,020 m. Workforce 3+3+14+4+2 = 26. Plant 2+3+1+2+2+3+1+2 = 16. TRIFR 1 / 104,800 × 1,000,000 = 9.54, reported as 9.5. Fictional notice on every page. ISO wording is explicitly non-certified. Deduction: `improvements.md` and v2 `content.json` improvement 2 say the original page 2 listed "six vague project bullets ('Byford Residential Estate – Bulk earthworks and roads')". The before PDF page 2 is a four-row project table, and that quoted phrase does not appear. |
| Procurement usability | 9 / 10 | Insurance, expiries, references and provenance sit on page 6 where a buyer looks for them. Reconciled ledger, plant schedule, workforce, contacts and live link are present. Ledger wraps slightly slow the scan. Cover correctly drops the compliance grid and keeps a discreet QR. |
| Technical | 5 / 5 | QR on pages 1 and 6 decodes to `https://anaxabids.com.au/live/mardella-civil` from the supplied A4 renders and from a 300 dpi re-render. QR link boxes are about 18.5 mm, discreet. 11 URI annotations: 9 live-page links, 1 mailto, 1 `https://anaxabids.com.au/`. No `file:///` links. Fonts embedded (Newsreader and IBM Plex Sans, subset). `master.zip` opens and matches the `master/` folder. Reprinting `master/after-master.html` from the unzipped bundle reproduces `after.pdf` exactly (identical text and 0.0 pixel difference on all 6 pages). Phone renders are readable for headlines and body, but the 7 pt cover footer and proof captions are faint, and the QR does not decode from the 390 px phone renders (it does from the A4 renders). |
| **Total** | **85 / 100** | **FAIL** |

## Evidence notes

- No real company names in case studies; clients are sector descriptors.
- No testimonials, tender wins or endorsements.
- No Lee Allen, no pricing, no "pilot", no GST wording.
- ABN 00 000 000 101 and ACN 000 000 101 are marked fictional.
- Workers' compensation is "Statutory (WA)".
- `https://anaxabids.com.au/live/mardella-civil` currently returns HTTP 404. `https://anaxabids.com.au/live/redbank-civil` returns 200. The QR encodes the correct intended URL, but the living page is not live. That is a publish gate, not a fault inside the PDF, and it must be resolved before any demonstration is published.

## Sameness

- No shared sentences with Banded Ridge v2 or Vernier v2. Shared 5-word phrases are only the required fictional label, ABN pattern, verification date and common insurance wording.
- Visual overlap remains in three places: the cover fact-line + QR, the numbered 2×2 capability grid (shared with Banded Ridge v2 page 3), and the multi-column statistic strip (pages 4 and 6), which is the pattern Lee asked to remove.
- "Priya Subramanian" is also a named person in the Vernier shutdown portfolio (different role). Optional, but a buyer comparing the three demos may notice the reused name.

## Required fixes

1. **Page 5, introductory sentences** under "Owned Plant & Machine-Control Schedule" and "Direct WA Workforce" are 9.0 pt running text. Raise to at least 9.5 pt, preferably 10–10.5 pt. Cut or reflow rather than shrinking.
2. **Page 5, "Verified Technical Competencies" list** is 8.74 pt. This is running list text, below the 9.5 pt floor. Raise to at least 9.5 pt.
3. **Page 5, personnel ticket lines** (Callum Brennan, Tessa Kowalski, Dwayne Narkle, Priya Subramanian) are 7.8 pt, below the 8 pt caption/table minimum. Raise to at least 8 pt, preferably 8.5–9 pt. The experience tags beside the names are 7.7 pt; raise those too.
4. **Page 5 and page 6, table header rows** ("Plant Category", "Qty", "Role Group", "Headcount", "Reference", "Insurance / Compliance Item", "Limit / Scope", "Expiry / Review", "Status") are 7.7 pt. Raise to at least 8 pt.
5. **Page 6, insurer / record descriptor lines** under each compliance item ("APRA-regulated Australian insurer (fictional)" and the matching lines) are 7.6 pt. Raise to at least 8 pt.
6. **Page 4, ledger note** under the table is 7.7 pt. Raise to at least 8 pt.
7. **Page 1, proof-line captions** ("Mardella depot, WA", "Direct crew & owned GPS plant", "FY25–26 delivery · 104,800 hrs") are 7.39 pt, and "Insurance expiries & VOC status." is 7.3 pt. Raise to at least 8 pt.
8. **Page 1, cover colophon and QR URL** are 7.1 pt, and the fictional notice in the footer is the same size. They are hard to read on the phone render. Raise to at least 8 pt. The wordmark line "CIVIL & EARTHWORKS" at 6.0 pt (4.81 pt on page 6) is part of the logo lockup; increase it if it can be done without unbalancing the mark, otherwise leave the logo and fix the colophon.
9. **Page 4, statistic strip** ("$7.86M", "82,500 m³", "2,020 m", "0 strikes") is four equal KPI columns separated by hairlines. It is the v1 dashboard bar without the dark fill. Replace it with a sentence or a short typographic line that does not read as metric tiles, or fold the totals into the ledger heading.
10. **Page 6, safety index** ("104,800", "0", "1", "0.0", "9.5", "0" across six columns) is a dashboard-style statistic row. Keep every figure and the denominator, but set them as a short prose statement or a plain two-column safety table, not six equal display numbers.
11. **Page 2, "Four core civil disciplines"** is a numbered 01–04 two-by-two grid, the same composition as Banded Ridge v2 page 3. Give civil delivery capability its own composition, as the redesign brief requires: for example a single vertical sequence, or capability woven into the narrative, not a four-cell grid.
12. **Page 4, project ledger**, "Key Verification" and "Dates" columns are too narrow. "9d early", "0 strikes", "5 days", "0 NCRs" and "Mar 2026" each break so the last word sits alone. Widen those columns or shorten the cell text so each cell stays on one line.
13. **Page 6, contact panel**, left column breaks "self-performed" as "self-" / "performed" and "schedule-of-rates" as "schedule-of-" / "rates". Rewrite or widen the column so hyphenated compounds are not split after the hyphen.
14. **Page 3, streetscape caption** wraps so "photography." sits alone on the next line, right-aligned. Reflow the caption onto one line or balance the two lines.
15. **`improvements.md` and v2 `content.json`, improvement 2, "Before"**: correct the description of the original. Before page 2 lists four projects in a table (Byford, Mundijong, Armadale/Kelmscott, Kwinana), not six vague bullets, and the quoted phrase "Byford Residential Estate – Bulk earthworks and roads" is not in `before.pdf`.
16. **Before publication**, make `https://anaxabids.com.au/live/mardella-civil` resolve and re-test the QR against the live page. Do not publish the demonstration while that URL returns 404.

## Optional improvements

- Page 5 depot photograph: recrop so the excavator booms are not sliced by the top edge of the band, and consider bleeding it to the page edges if the brief's full-bleed header is still wanted.
- Page 1 QR sits in a thin hairline box. Remove the box so the code sits quietly on the paper.
- Muted grey `#78847F` used for the fictional notice and cover footer has contrast of about 3.7:1 on `#FAF8F4`, below 4.5:1 for small text. Darken it toward `#55625D`.
- Soften "Proven delivery", "handover certainty" and "zero-strike service discipline".
- Vary the bold-lead dash outcome lists so pages 3 and 4 do not share one bullet rhythm.
- Consider renaming "Priya Subramanian" in one of the two demos, since the same full name appears in Vernier.
- Running footers on pages 2–5 are 7.6 pt. They are furniture rather than captions, but bringing them to 8 pt would help the phone view.

## Re-review

After the required fixes, repeat the independent review on the rebuilt PDF, A4 renders and phone renders. Do not treat the builder self-score of 96/100 as the gate result.
