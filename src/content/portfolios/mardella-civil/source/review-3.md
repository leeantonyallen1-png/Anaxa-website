# Independent Design & Evidence Review 3 — Mardella Civil & Earthworks (v2)

**Reviewer:** independent (not the builder). Read-only review; only this report was written.  
**Date:** 31 Dec 2026 (AWST)  
**Document:** `/workspace/anaxa-portfolios/v2/civil/after.pdf` (6 pages, A4)  
**SHA-256:** `151668a5d2c57fbf69ebd2f1acbfb4a35c7f8f9240da6aaeac6c2394a5531dd6`  
**Previous results:** round 1, 85/100 FAIL; round 2, 90/100 FAIL.

## Verdict

**Total: 93.5 / 100 — PASS**

All five round-2 required items are resolved. There are no unresolved critical design failures, no privacy failures and no material evidence failures in the capability statement. One minor page-attribution error remains in the supporting improvement 3 text: a genuine quotation from original page 1 is attributed to original page 3. Correct it before publishing the comparison; it does not require the PDF to be redesigned.

## Scores

| Category | Round 2 | Round 3 | Notes |
|---|---:|---:|---|
| Creative distinctiveness & brand fit | 18 | **18 / 20** | Distinct limestone, jarrah and terracotta editorial monograph. Page 2 follows the civil work sequence through to title handover. |
| Editorial layout & typography | 16 | **18.5 / 20** | All footer and header collisions are fixed. Clear margins throughout. A few minor date and compound-word breaks remain, and case-study narrative is 9.64–9.8 pt. |
| Imagery | 9 | **9 / 10** | Unchanged; all photographs are well cropped and labelled illustrative. |
| Copy quality & specificity | 14 | **14 / 15** | Specific to Mardella's depot, crew, plant and local projects; passes the name-swap test. Page 2 edits preserve the facts. The redundant page 3 handover wording is fixed. |
| Evidence accuracy & consistency | 18.5 | **19.5 / 20** | The invented quotation is gone. All PDF facts reconcile. Half a point deducted for the misattributed page number in improvement 3. |
| Procurement usability | 9.5 | **9.5 / 10** | Credentials, insurances, safety, plant, projects and contacts remain complete. |
| Technical | 5 | **5 / 5** | QR codes, links, embedded fonts and master reprint verified. |
| **Total** | **90** | **93.5 / 100** | **PASS** |

## Round-2 required fixes

| # | Item | Status | Independent verification |
|---|---|---|---|
| 1 | Improvement 1 misdescribed the original | Resolved | The invented phrase "Reliable Earthworks. Built to Last." is removed from both files. Improvement 1 now accurately quotes original page 1 and acknowledges its general mention of staff and fleet. |
| 2 | Page 2 footer rule crossed "clearance." | Resolved | The introduction and later sections were shortened without reducing type. The last line ends 24.9 pt above the footer rule. |
| 3 | Page 5 last personnel line touched the footer | Resolved | Hannah Whitfield's last line now ends 11.7 pt above the footer rule. Leading middle dots on experience lines are removed. |
| 4 | Page 6 footer collided and overflowed | Resolved | 92.3 pt separates the fictional notice/ACN from "Prepared by Anaxa". The footer ends at x = 549.9 pt. |
| 5 | Page 4 header exceeded the right margin | Resolved | Header now reads "03 · Industrial Pavements & Ledger"; the company name ends at x = 549.9 pt. |

## Quotations from the original

I extracted every quoted passage in the three "before" descriptions in `improvements.md` and the corresponding three entries in `content.json`: 29 quotations per file, 58 in total. Each was compared with `pdftotext` output from `before.pdf`, which is unchanged.

- **Improvement 1:** all 10 quotations match original page 1.
- **Improvement 2:** all 15 quotations match original page 2. Three project names and some locations wrap across lines in the original table; `pdftotext -layout` interleaves the neighbouring columns, while reading-order extraction confirms the full project names. The location pairings are correct.
- **Improvement 3:** three of four quotations match original page 3. The quotation **"We are committed to a Zero Harm Culture across all our worksites."** is verbatim text from the original, but it is on **page 1**, under "Safety First". Original **page 3** says "Zero Harm Culture: Safety is our number one priority on every site." Both files attribute the page 1 sentence to page 3. The substance of the improvement is still accurate, because page 3 does use "Zero Harm Culture".

## Visual and bounding-box checks

All six pages were rendered independently at 150 dpi and inspected, and the supplied phone renders were checked. Text bounding boxes were compared with the 16 mm side margins (45.35–549.92 pt), the top and bottom of the page, and every horizontal rule extracted from the PDF.

| Page | Text x range (pt) | Content clearance above lower/footer rule | Rule crossings | Outside margins |
|---|---|---:|---:|---:|
| 1 | 45.35–549.92 | 8.0 pt (cover colophon rule) | 0 | 0 |
| 2 | 45.35–549.91 | 24.9 pt | 0 | 0 |
| 3 | 45.35–549.91 | 16.7 pt | 0 | 0 |
| 4 | 45.35–549.91 | 10.2 pt | 0 | 0 |
| 5 | 45.35–549.92 | 11.7 pt | 0 | 0 |
| 6 | 45.35–549.92 | 19.9 pt | 0 | 0 |

Headers on pages 2–6 sit 8.75 pt above their header rules. No meaningful text overlaps were found; the only intersecting bounding boxes are adjacent letters and punctuation within individual headlines. Full-bleed photographs and background bands intentionally extend to the page edges.

## Regression checks

- **Type:** minimum size is 8.10 pt on every page. PyMuPDF span sizes were checked against the PDF content stream, multiplying each font size by its cumulative transformation. Running text remains at least 9.6 pt (page 5 competencies and page 6 notes); other narrative is 9.64–13 pt. No matching text became smaller than in round 2. Smaller text is limited to captions, metadata, tables, personnel records and running headers and footers.
- **Facts:** comparison with the round-2 PDF shows only the intended edits described above. Structured facts match v1, except for the previously verified rename of Priya Subramanian to Hannah Whitfield. Projects total $7.86M; staff 26; owned plant 16; safety 104,800 hours, 0 LTI, 1 MTI, TRIFR 9.5. Insurance amounts, expiries and both fictional phone numbers are unchanged.
- **ABN:** the fictional **ABN 00 000 000 101 (fictional)** remains on the cover, in the colophon beneath the photograph, and in the footers of pages 2–5. This is sensible. Page 6 no longer repeats it; its footer retains the fictional notice and **ACN 000 000 101 (fictional)**. Adding the ABN beside the ACN is optional only.
- **Fictional labelling and privacy:** every page retains "Fictional illustrative deliverable — no real client data". No old staff name appears in the deliverable.
- **QR and links:** both 18.5 mm QR codes, on pages 1 and 6, decode to `https://anaxabids.com.au/live/mardella-civil` at 150 dpi, at 300 dpi, from the supplied A4 renders and from the reprint. As before, the 390 px full-page phone thumbnails do not decode the codes. There are 11 correct link annotations and no `file:///` links.
- **Fonts:** Newsreader and IBM Plex Sans remain embedded.
- **Master:** `master.zip` passes its integrity test, and all 12 files match the working files. The duplicate archive inside `master/` is identical. A fresh Chrome print of the unzipped master matches `after.pdf` exactly in text, links and pixels on all six pages at 150 dpi.

## Pre-publication conditions

1. Correct improvement 3 in both `improvements.md` and `content.json`: replace the misattributed quotation with the actual page 3 wording, "Zero Harm Culture: Safety is our number one priority on every site.", or identify the existing quotation as coming from page 1. This is a text-only correction.
2. Make `https://anaxabids.com.au/live/mardella-civil` resolve; it still returns HTTP 404. Confirm the living page is labelled fictional and matches the PDF, then test the hosted QR code and link.
3. Complete the final cross-portfolio sameness check before publishing the approved, labelled demonstration.

## Optional notes

- Remaining minor line breaks: the year "2026" sits alone after "Jan – Jul" on page 3 and after "Aug 2025 – Mar" on page 4; "Heavy-Duty" splits in the page 4 heading; "lost-time" splits in the page 6 lead statement.
- If space allows in a later edition, raise the page 3 and 4 case narratives from 9.64–9.8 pt to 10 pt.
- The website's mobile viewer should support zooming to full-resolution pages, because small table text and captions are difficult to read when a whole A4 page is fitted to a phone screen.
