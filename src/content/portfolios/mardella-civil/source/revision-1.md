# Revision 1 — Mardella Civil & Earthworks v2

Fictional illustrative deliverable — no real client data.

Response to the independent review in `review-1.md` (85/100, fail). `review-1.md`, `before.pdf` and the website were not changed. The Darling Scarp Monograph direction is unchanged: Newsreader + IBM Plex Sans, limestone #FAF8F4 / jarrah #1B2623 / terracotta #B55228, 6 pages.

This is a builder revision record, not the delivery gate. An independent reviewer should re-score the rebuilt files.

## Required fixes

1. **p5 intro sentences under plant and workforce headings.** Raised from 9.0pt to 10pt. Measured 10.00pt.
2. **p5 competencies list.** Raised from 8.74pt to 9.6pt. Measured 9.60pt.
3. **p5 personnel ticket lines and experience.** Ticket lines raised from 7.8pt to 8.6pt. Experience lines raised from 7.7pt to 8.6pt and moved under the role as plain muted text on its own line, with no tag, pill or accent chip.
4. **p5 and p6 table headers.** Raised from 7.7pt to 8.3pt.
5. **p6 insurer descriptor lines.** Raised from 7.6pt to 8.2pt.
6. **p4 ledger note.** Raised from 7.7pt to 8.3pt.
7. **p1 proof-line captions.** Raised from 7.3pt to 8.3pt.
8. **p1 cover footer, fictional notice and QR URL.** Raised from 7.1pt to 8.1pt. The muted grey `--subtle` colour was darkened from #78847F to #55625D so the notice and colophon hold contrast on limestone. The colophon is now two stacked lines so the larger type is not clipped. The QR caption block sits under the code rather than colliding with it.
9. **p4 four-figure strip.** The dashboard strip ($7.86M, 82,500 m³, 2,020 m, 0 strikes) was removed. It is now one serif sentence: "Across the four packages Mardella moved 82,500 m³ of verified bulk cut-to-fill and laid 2,020 m of DN300–DN900 RCP stormwater, with 0 underground utility strikes recorded over the 24 months." The ledger heading carries the reconciled total: "Four packages totalling $7.86M · reconciled to fictional project files".
10. **p6 six-column safety figures.** Replaced by prose that keeps every figure and the denominator: "Across the 24-month rolling period, Mardella recorded 104,800 hours worked, 0 lost-time injuries (LTI) and 1 medical treatment injury (MTI). That gives an LTIFR of 0.0 and a TRIFR of 9.5 per 1,000,000 hours worked. 0 utility strikes were recorded over the same period." The denominator note is retained, including the Sep 2025 MTI, 0 RWI, 1 TRI, and 1 / 104,800 × 1,000,000 = 9.54, reported as 9.5.
11. **p2 capability composition.** The numbered 01–04 two-by-two "Four core civil disciplines" grid was removed. Page 2 now runs a vertical job sequence, "From clearing to handover, in the order the work happens": Clearing, Drainage, Pavements, Handover. Each stage is an italic terracotta label beside editorial prose with a serif run-in head (Bulk and detailed earthworks; Stormwater, sewer and deep drainage; Roadworks, pavements and kerbing; Residential and industrial subdivisions). It is not a card grid and is not numbered. It does not repeat Banded Ridge v2 page 3 (left-hand scope list beside a plant table, under a photo header) or Vernier v2 page 2 (numbered 01–04 horizontal rows).
12. **p4 ledger wraps.** Dates and Key Verification cells are single lines. The Project column was widened, and "Access Road & Culvert" is kept together so the Mundijong name breaks as "Mundijong Industrial" / "Access Road & Culvert" rather than leaving "Culvert" alone.
13. **p6 contact hyphen breaks.** "self-performed" and "schedule-of-rates" are kept intact with nowrap spans. Both appear unbroken in the contact panel.
14. **p3 streetscape caption widow.** Shortened to one line: "Completed residential road, kerbing and retaining walls — illustrative photography." The lower drainage caption was also reflowed so "Illustrative photography." sits on its own line as a full phrase, not a one-word widow.
15. **Before-description in improvements.md and content.json.** Corrected against `before.pdf`. Original page 2 lists five service bullets and a four-row project table (Project / Location / Work Completed): Residential Subdivision Works, Byford; Industrial Access Road Upgrade, Mundijong; Council Drainage & Streetscape, Armadale / Kelmscott; Commercial Bulk Earthworks Pad, Kwinana. The phrase "Byford Residential Estate – Bulk earthworks and roads" is not in the original and has been removed.

Item 16 (live page 404) was left to the website work.

## Optional notes

- **p5 depot photo.** Replaced the sliced band with a pre-crop, `photos/depot-fleet-band.jpg` (1280×280, from 27.5% to 66.5% of the source height). Boom tips, machines and tracks are intact. The original `depot-fleet.jpg` is unchanged.
- **Cover QR hairline box.** Removed. The code sits on the paper with no frame.
- **Low-contrast muted grey.** `--subtle` darkened to #55625D.
- **Slogan-like phrases.** Rewritten as specific facts: p2 "Self-performed civil packages, programmed around the developer's title dates."; p3 "Four FY25–26 packages across greenfield estates and live council corridors."; p4 "Heavy pavements and engineered pads on Perth's industrial corridors."
- **Name reuse.** "Priya Subramanian" renamed to "Hannah Whitfield" in the PDF, master HTML and `content.json`. Role, experience and tickets are unchanged. `review-1.md` still contains the old name because that file was left unchanged.
- **Logo subtitle.** "CIVIL & EARTHWORKS" in both logo SVGs was enlarged. Measured 8.77pt on the cover and 8.14pt on page 6.
- **Running furniture.** Running heads raised to 8.2pt and running feet to 8.1pt. Captions raised to 8.3pt.
- **Page 2 margin notes.** CSS 9.5pt rendered as 9.49pt, so those notes and the sequence-head note were set to 9.7pt.
- **Page 6 notes.** Denominator note, provenance note and the contact-panel enquiry paragraph were raised to 9.6pt. The contact panel padding and heading were tightened so the provenance note stays fully visible above the panel.

## Minimum font size per page

Measured with PyMuPDF span sizes on the rebuilt `after.pdf`. No span is under 8pt.

| Page | Minimum size | Where the minimum sits |
| --- | ---: | --- |
| 1 | 8.10pt | Cover QR URL, colophon and fictional notice |
| 2 | 8.10pt | Running footer |
| 3 | 8.10pt | Running footer |
| 4 | 8.10pt | Running footer |
| 5 | 8.10pt | Running footer |
| 6 | 8.10pt | Running footer |

Running text is at least 9.5pt. Page 2 margin notes measure 9.70pt. Page 3 and page 4 narrative measures 9.64pt and above. Page 5 competencies measure 9.60pt and the plant/workforce intros measure 10.00pt. Page 6 safety prose is 13pt; the denominator note, provenance note and contact enquiry paragraph are 9.6pt. Table text, captions, labels and footers are between 8.10pt and 8.8pt.

## Other checks

- 6 pages, A4 (594.96 × 841.92 pt).
- Fictional notice present on every page.
- Fonts embedded and subset: Newsreader and IBM Plex Sans.
- Links: 9 × `https://anaxabids.com.au/live/mardella-civil`, 1 mailto, 1 `https://anaxabids.com.au/`. No `file:///` links.
- QR: cover and page 6 decode to `https://anaxabids.com.au/live/mardella-civil` from the 150 dpi A4 renders (OpenCV, with upscaling where the detector needs it) and from a 300 dpi PDF render. The 390 px phone renders do not decode, which the first review also recorded; the code is intentionally discreet.
- Facts unchanged: $2.62M + $2.04M + $1.78M + $1.42M = $7.86M; 26 staff; 16 owned units; 104,800 hours; 0 LTI; 1 MTI; TRIFR 9.5; phones (08) 5550 0140 and 0491 570 142; insurance amounts and expiries unchanged.
- `master.zip` and `master/master.zip` rebuilt and identical. They include `photos/depot-fleet-band.jpg`. Reprinting the unzipped `master/after-master.html` reproduces `after.pdf`: identical text and 0 pixel difference on all 6 pages at 80 dpi.
- A4 renders: `pages/after-1.png` … `after-6.png` at 150 dpi (1240×1754). Phone renders: `pages/phone-after-1.png` … `phone-after-6.png` at 390×552.

## Not done

- The live credentials URL still needs the website fix. Not touched here.
- No self-score is offered as the gate result.

## Round 2 fixes

Response to review-2.md (90/100, failed on the five items below). review-1.md, review-2.md and before.pdf were left unchanged.

1. **Descriptions of the original.** All three "before" descriptions in improvements.md and content.json now quote before.pdf verbatim. The invented phrase "Reliable Earthworks. Built to Last." was removed from improvement 1, which now describes "ABOUT OUR COMPANY" and "OUR VISION & VALUES" and acknowledges the mention of approximately 26 staff and a modern fleet. Improvement 2 quotes the five service bullets exactly. Improvement 3 replaces the paraphrased quotation "ISO-aligned systems" with the original wording: "We operate internal safety, quality, and environmental systems aligned with ISO standards."
2. **Page 2.** Shortened the introduction, the sequence heading and the pavement and handover descriptions without dropping facts or reducing type. The single-word final lines "kerbing." and "clearance." are gone. The last line now ends 24.9 pt above the footer rule.
3. **Page 5.** Reduced the space below the depot photograph from 4 mm to 3 mm and the personnel-entry padding from 1.4 mm to 0.9 mm. Removed the leading middle dots from the four experience lines. Hannah Whitfield's last line now ends 11.7 pt above the footer rule.
4. **Page 6.** Removed the duplicate ABN from the footer. The footer retains the fictional notice and the ACN, which appears only there; the ABN remains on the cover and in the footers of pages 2–5. There is now a 92.3 pt gap before "Prepared by Anaxa", and the footer ends at the right margin.
5. **Page 4.** Shortened the running header to "03 · Industrial Pavements & Ledger". The company name now ends at the right margin.

Additional small changes: increased the gap between the cover QR URL and its lower rule; rewrote the page 3 handover sentence as suggested by the reviewer; softened the absolute procurement wording in improvements.md; updated the photo credits and noted the required installed fonts in the master README.

### Bounding-box and margin check

Every text span on all six pages was checked with PyMuPDF against the 16 mm side margins (x = 45.35 to 549.92 pt) and against the rendered header and footer rules. Result: **0 violations**.

| Page | Text x range (pt) | Clearance above lower rule | Intersection | Minimum font |
|---|---|---:|---|---:|
| 1 | 45.35–549.92 | 8.0 pt (cover colophon rule) | None | 8.10 pt |
| 2 | 45.35–549.91 | 24.9 pt | None | 8.10 pt |
| 3 | 45.35–549.91 | 16.7 pt | None | 8.10 pt |
| 4 | 45.35–549.91 | 10.2 pt | None | 8.10 pt |
| 5 | 45.35–549.92 | 11.7 pt | None | 8.10 pt |
| 6 | 45.35–549.92 | 19.9 pt | None | 8.10 pt |

No type was reduced. The PDF remains six pages and carries the fictional notice on every page. Both master archives were rebuilt and are identical. A print from the unzipped master matches after.pdf in text, links and pixels on all six pages at 150 dpi. QR codes on pages 1 and 6 decode to https://anaxabids.com.au/live/mardella-civil from the supplied A4 renders, a 300 dpi render and the reprinted master.


## Provenance & quote fixes (31 Dec 2026)

- Image provenance: all 5 raster images placed in `after.pdf` (pp. 1, 2, 3, 3 and 5) were extracted with PyMuPDF and matched by byte hash to `photos/`. Each source carries a C2PA manifest naming Grok Imagine with `digitalSourceType` trainedAlgorithmicMedia, so all 5 are recorded as **AI-generated illustrations created for Anaxa**. Licensed stock: 0. `depot-fleet-band.jpg` is a crop of the generated `depot-fleet.jpg`, which is not placed directly.
- Added `image-register.md` and rewrote `photos/CREDITS.md` to match.
- Page 6: added an 8.2pt image-credits colophon between the contact panel and the footer rule: "Image credits: all photographs in this statement (pp. 1, 2, 3 and 5) are AI-generated illustrations created for this fictional demonstration; they do not depict real sites, people or equipment." To make room without collisions, the contact panel was raised 9.5 mm and the page 6 register row padding reduced from 1.25 mm to 0.55 mm. No type size changed. Existing "illustrative photography" labels are unchanged. The cover is unchanged.
- Bounding boxes: colophon sits 4.6 pt below the contact panel and 7.2 pt above the footer rule; the provenance note ends 4.7 pt above the panel. No overlaps.
- Quotes: no quoted statements attributed to staff, clients or referees in `after.pdf` or `content.json`.
- Rebuilt from `master/after-master.html`. Pages 1–5 are pixel-identical to the previous build. `pages/after-N.png` (150 dpi) and `pages/phone-after-N.png` (390 px) regenerated. `master.zip` and `master/master.zip` rebuilt.
- Checks: QR on pages 1 and 6 decode to https://anaxabids.com.au/live/mardella-civil; minimum text 8.1 pt; fonts embedded; no file:/// links; fictional label on all 6 pages; facts unchanged; PDF about 2.08 MB.
