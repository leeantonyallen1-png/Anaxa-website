# Vernier Mechanical & Shutdowns v2 — Revision 1

> Fictional illustrative deliverable — no real client data.

- **Date:** 31 Dec 2026, AWST
- **Trigger:** independent review `review-1.md` scored 86/100 (FAIL; pass mark 90). `review-1.md` is unchanged.
- **Direction kept:** Engineering Monograph — white/navy, Space Grotesk + IBM Plex Sans, navy `#0E1B2B`, teal `#0E7490`. No floating tags, no insurance cards, discreet QR.
- **This note is a builder record, not a review.** An independent re-review is the gate. No score is claimed here.

## Required fixes

| # | Item | What changed |
|---|---|---|
| 1 | Page 3 readiness schedule printed at 5.55–6.6pt because the SVG was scaled to 75% | The SVG was removed and the schedule redrawn in HTML/CSS at real point sizes. Column heads and legend are 8pt, row titles 9pt, row sub-lines 8pt. In-bar labels were dropped rather than squeezed; the bars and the colour legend still show the phase. The generic title “Standard turnaround readiness” is now “How a Vernier shutdown is prepared”. Measured minimum on page 3 is 7.99pt (CSS 8pt). |
| 2 | Page 5 leadership ticket lines 7.8pt | `.leader-tickets` raised to 8.5pt. Names unchanged, including Priya Subramanian. |
| 3 | Page 5 workshop crop cut through the pipe spool | The panorama crop was replaced by the full workshop photograph, uncropped, at 66 × 49.5 mm (the source is 4:3), set beside a short Henderson workshop note. The spool, roller stands and 10 t gantry are all in frame. The caption describes that scene and labels it illustrative. |
| 4 | Page 4 ~70 mm empty below case study 04, and $4.16M shown twice | The KPI-style highlight row was removed and the pump photograph enlarged from 88 mm to 122 mm tall, cropped from the left (`object-position: 0% 50%`) so the technician’s face stays in frame. The track-record line now follows case study 04 instead of sitting on the bottom margin. Case 04 ends at about 255.5 mm; the track-record line sits at about 269–273 mm; the footer starts at about 284 mm. The footer’s “Reconciled showcase total: $4.16M across 4 outages” was replaced with “Fictional illustrative records”. The $4.16M total remains once on page 4, in the track-record line. |
| 5 | Cover shared Mardella’s structure | New asymmetric cover. Left column (about 124 mm): logo, fictional notice at 8.5pt, eyebrow, headline, deck, one proof sentence, then a 20 mm QR with no border beside the company details and live URL. Right column (about 86 mm): full-height crop of the plant photograph. There is no row of three facts. Proof is one sentence: “Four reconciled WA shutdowns totalling $4.16M, delivered across 326,500 exposure hours with 0 LTI; 38 core trades scaling to 95+ personnel at peak.” Compared side by side with the current Mardella cover (stacked headline, full-width photo, fact row) and the Banded Ridge cover (photo-led, title low), the Vernier cover is a vertical split. The logo descriptor, previously 5.5pt, now prints at 8.16pt because the logo is set larger. |
| 6 | Page 2 arranged like Banded Ridge page 2 | Page 2 recomposed as a full-width opening: kicker and 22pt headline, introduction in two columns, then an inset flange photograph (112 × 42 mm) with the service-area note beside it, then four discipline rows with the title on the left (about 62 mm) and the description plus a semicolon-separated scope on the right. It is not the mining page’s sidebar/narrative/pull-quote, and not a 2×2 card grid. The em-dash scope bullets were replaced with semicolons. |

## Optional items

| Item | Result |
|---|---|
| Page 6 labels at 7.6–7.9pt | Done. Safety note and contact labels are 8.2pt. The URL under the QR is 8pt. The hairline around the page 6 QR was removed. The URL wraps after “vernier-” because the column is narrow; both lines are 8pt. |
| Page 4 tight header gap | Done. The header section was shortened to “03 · Rotating Equipment & Utilities”, leaving about 16 mm between the section title and the fictional notice. |
| Stat rows leaning KPI | Done. The page 4 highlight trio was removed. Page 3 case study 02’s stat stack became a two-column narrative plus one closing sentence of outcomes. |
| “zero” repeated 12 times | Done. `pdftotext` finds 0 uses of “zero” in the revised PDF (12 in the pre-revision PDF). Outcomes now use “no” or the numeric “0” already used in the safety figures. |
| Flange-tool caption | Done by caption, not by regenerating the photo. The page 2 caption is now “Fitter working on a bolted process pipe flange. Illustrative photography.” It no longer says the tool is a hydraulic torque wrench. The image file is unchanged. |
| Logo descriptor 5.5pt | Done as part of the cover change: 8.16pt. |
| `build_pdf.py` hardcoded path | Done. Paths are resolved from the script’s own folder. With no argument it writes `../after.pdf` and `../pages/`. An optional argument sets another output folder. A copy unzipped to `/tmp/vernier-copy2` built into that copy and left the deliverable PDF byte-identical. Page PNGs are now A4 at 150 dpi (1240 × 1754). |

## Minimum printed type size

Measured with PyMuPDF span sizes on `after.pdf`. Chrome embeds CSS 8pt as 7.99pt; that is 8pt, not a sub-8pt size. No span is below 7.99pt.

| Page | Minimum span | Where the minimum sits | Body text |
|---|---:|---|---|
| 1 Cover | 7.99pt | “Full insurance & evidence register on page 6”; photo caption. Notice 8.5pt; logo descriptor 8.16pt | Deck 10.6pt |
| 2 Profile | 7.99pt | Running header, fictional notice, caption, footer | 10.2pt |
| 3 Schedule & cases | 7.99pt | Schedule legend, column heads and row sub-lines; header and footer | 10.0pt |
| 4 Cases 03–04 | 7.99pt | Header, caption, footer | 10.0pt |
| 5 Workforce & tooling | 7.99pt | Header, caption, table headers, footer. Ticket lines 8.5pt | 10.0pt |
| 6 Safety & contact | 7.99pt | Header, table headers, footnote, QR URL, footer | 10pt range |

## Checks

- 6 pages, A4 `594.96 × 841.92 pt`.
- Fonts embedded: Space Grotesk and IBM Plex Sans subsets, `pdffonts` emb = yes.
- No `file:///` links. Live-credentials links point to `https://anaxabids.com.au/live/vernier-mechanical`.
- Fictional label “Fictional illustrative deliverable — no real client data” is on all 6 pages.
- QR decode (OpenCV), both codes → `https://anaxabids.com.au/live/vernier-mechanical`:
  - `pages/after-1.png` (150 dpi): decoded.
  - `pages/after-6.png` (150 dpi): decoded.
  - PDF rendered at 300 dpi, pages 1 and 6: decoded.
  - `pages/phone-after-1.png` and `pages/phone-after-6.png` (390 px wide): OpenCV did not decode. The previous review recorded the same result for the 390 px phone renders and treated the clickable link as the phone route. The QR image boxes are 20 mm on the cover and 19 mm on page 6.
- The live URL itself still returns HTTP 404 (checked 31 Dec 2026). That is a publication task, not a change to this document.
- Facts checked against the pre-revision text: Priya Subramanian, (08) 5550 0301, $20,000,000 / Statutory WA / $10,000,000 / $4,500,000, expiries, TRIFR 10.37 / 9.21 / 0.00 / 6.13, 326,500 hours, and the FICT- references are all still present. $4.16M remains the showcase total. The cover no longer repeats 6.13; page 6 still states it.
- `before.pdf`, the four photos, and `review-1.md` are byte-identical to the pre-revision backup.
- No text sits outside the page edges.

## Not changed

- The flange photograph was not regenerated. Only its caption was corrected.
- The hosted credentials page was not published.

## Round 2 fixes

**Trigger:** independent review-2.md, 86/100 (FAIL). review-1.md and review-2.md are unchanged. The cross-portfolio sameness check passed, so the cover and page compositions were kept. This is a builder record; an independent re-review is still required.

1. **Quotations:** ran \`pdftotext -layout before.pdf\` and checked every quotation in improvements.md and content.json. All 12 quotations in each file are now verbatim and attributed to the correct page of before.pdf (page 1: planned and unplanned plant outages, experienced team; page 2: project summary, core team and workshop; page 3: 0 LTIs, fully insured, internal HSEQ management system). The three unsupported quotations were removed.
2. **Cover wording:** now reads: "Four showcased WA shutdowns worth $4.16M. Company-wide safety record for FY24–FY26: 0 LTI in 326,500 exposure hours. Workforce: 38 core trades, scaling to 95+ personnel at peak." The positioning line was also given a balanced two-line break.
3. **Cover photograph:** replaced with a real Pexels photograph by Robert So, "Metal Pipes and Reservoirs of a Factory", under the Pexels License. 926 × 3200 px across 86 × 297 mm = **274 ppi**. Labelled illustrative.
4. **Page 2 photograph:** replaced with a real Wikimedia Commons photograph by Budakim, "Flanş Bağlantısı.jpg", under **CC BY-SA 4.0**. 1330 × 475 px across 112 × 40 mm = **301 ppi**. Caption: "Bolted flanges on an industrial pipe spool, with numbered bolt-tightening markers. Illustrative photography." A linked 8pt credit was added to page 6. Sources and licences are recorded in photos/CREDITS.md and an identical copy at master/photos/CREDITS.md.
5. **Page 2 clearance:** reduced the photograph height from 42 mm to 40 mm and slightly reduced the vertical padding of the discipline rows, without changing type sizes. The last line's text box is now **5.0 mm** above the footer rule.

Page 5's tooling-table row padding was also reduced slightly (no type change), increasing its footer clearance. Page 6's register row padding was reduced slightly to fit the photo credit.

### Verification

| Page | Minimum font | Content below header rule | Content above footer rule |
|---|---:|---:|---:|
| 1 | 8.0pt (7.995) | n/a (cover) | n/a (cover) |
| 2 | 8.0pt (7.995) | 7.03 mm | 5.01 mm |
| 3 | 8.0pt (7.995) | 6.91 mm | 8.37 mm |
| 4 | 8.0pt (7.995) | 7.06 mm | 8.10 mm |
| 5 | 8.0pt (7.995) | 26.08 mm (photo above) | 3.99 mm |
| 6 | 8.0pt (7.995) | 7.03 mm | 4.03 mm |

- Bounding-box check on all six pages, using both PDF text and the rendered HTML layout: no text crosses a header or footer rule, no text overlaps, and all text is within the side margins. The cover caption sits inside the full-bleed cover photograph, 5 mm above its bottom edge, as before.
- Both QR codes decode at 150 and 300 dpi to https://anaxabids.com.au/live/vernier-mechanical. The live page still needs to be published and retested before handover.
- PDF is 6 A4 pages and under 4 MB, with embedded fonts and no file:/// links.


## Provenance & quote fixes (31 Dec 2026)

- Image provenance: 4 raster images placed in `after.pdf`. Licensed stock 2: cover `cover-process-plant-pexels.jpg` (Pexels, Robert So, Pexels License; verified on the Pexels page and feature-matched to the downloaded original) and page 2 `bolted-flanges-wikimedia.jpg` (Wikimedia Commons, Budakim, CC BY-SA 4.0; verified via the Commons API and feature-matched). AI-generated 2: `pump-laser-alignment.jpg` (p4) and `workshop-pipe-spools.jpg` (p5), each carrying a C2PA manifest naming Grok Imagine, trainedAlgorithmicMedia.
- Added `image-register.md`; updated `photos/CREDITS.md` and `master/photos/CREDITS.md` to match.
- Page 6 credit replaced with a two-line 8.2pt colophon: "Image credits: cover, Robert So / Pexels (Pexels License), cropped; page 2, Budakim / Wikimedia Commons, CC BY-SA 4.0, cropped. / Images on pp. 4 and 5 are AI-generated illustrations created for this fictional demonstration; they do not depict real sites, people or equipment." The block extends 4 mm beyond the text margins on each side so each line fits, and sits 5.1 pt below the referees note and 3.5 pt above the footer rule. Links kept. Pages 1–5 unchanged.
- Quotes: no quoted statements attributed to staff, clients or referees in `after.pdf` or `content.json`. The referees line only says referees are available on request.
- Rebuilt with `master/build_pdf.py`, which regenerated `pages/after-N.png` (150 dpi) and `pages/phone-after-N.png` (390 px). `master/master.zip` rebuilt.
- Checks: QR on pages 1 and 6 decode to https://anaxabids.com.au/live/vernier-mechanical; minimum text 7.995 pt, the pre-existing 8pt CSS text rendered with rounding (unchanged by this fix); fonts embedded; no file:/// links; fictional label on all 6 pages; facts unchanged; PDF about 1.83 MB.
