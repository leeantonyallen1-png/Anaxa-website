# Independent Design & Evidence Review 1: Vernier Mechanical & Shutdowns v2

> Fictional illustrative deliverable, no real client data.

- **Reviewer:** independent (did not build this document)
- **Reviewed:** 31 Dec 2026, AWST
- **Files:** `/workspace/anaxa-portfolios/v2/shutdown/` (after.pdf, pages/after-1..6.png, pages/phone-after-1..6.png, master/ incl. master.zip, content.json, creative-brief.md, improvements.md, self-check.md)
- **Fact source of truth:** `/workspace/anaxa-portfolios/shutdown/content.json` (v1)
- **Standard:** `/workspace/anaxa-portfolios/DESIGN-STANDARD.md` + owner direction for Vernier (keep clean white/navy engineering aesthetic; remove floating tags and insurance cards; reduce QR; let technical imagery and project outcomes carry the story)

## Verdict

**Total: 86 / 100. FAIL.** (Pass needs 90 or more and no unresolved evidence, privacy or critical design failures.)

Evidence is clean: every fact reconciles with v1. The design is a real step up from v1. It fails on type sizes below the standard's minimums (the page 3 schedule is 5.6–6.6pt), on a large empty area on page 4, on a poorly cropped page 5 photo, and on a cover that shares its structure with the Mardella civil cover.

## Rubric

| Category | Max | Score | Justification |
|---|---:|---:|---|
| Creative distinctiveness & brand fit | 20 | 16 | The white/navy/steel-teal engineering monograph, caliper mark, Space Grotesk + IBM Plex Sans and cool technical photos suit a shutdown contractor. Floating tags, cover KPI column and insurance cards are gone, and the QR is now discreet (20.9 mm on p1, 21.7 mm on p6). But the cover follows the same structure as Mardella Civil v2: logo top-left, notice top-right, kicker, large three-line headline, deck, full-bleed horizontal photo, and a row of three facts split by vertical hairlines with the QR. Vernier puts the fact row above the photo and Mardella puts it below, but the skeleton is the same. Inside, the page 2 profile (narrative left, photo bleeding off the right, pull line) closely mirrors Banded Ridge mining page 2 (photo left, narrative right, pull quote). |
| Editorial layout & typography | 20 | 15 | Margins are consistent (16 mm left and right on every page), there is no clipping or overlap, and body copy is 10–10.6pt. Against that: (1) every label in the page 3 readiness schedule renders at **5.55–6.6pt**. The SVG viewBox is 672 units wide but drawn 504.5pt wide, so it scales by 0.751. The builder's "7.4pt" is in SVG units, not printed points. (2) Page 5 leadership ticket lines are 7.8pt. (3) Page 6 has 7.9pt labels and a 7.6pt URL. (4) Page 4 has about 70 mm of empty space between the end of case study 04 and the track-record line, which looks unfinished. (5) Page 4 repeats the $4.16M reconciliation in the track-record line and again in the footer. (6) Page 4 puts the section title and the fictional notice about 5pt apart in the header. (7) The page 4 stat trio (±0.02 mm / 5.8 → 1.1 mm/s / 12 months) and the page 3 case 02 stat stack lean towards KPI styling, though they are typographic and not boxed. |
| Imagery | 10 | 8 | Four coherent, cool, technical images, all labelled illustrative, with no real logos. The page 5 panoramic crop is weak: it slices through the large pipe spool, so the foreground is a cut-off cylinder and the workshop, gantry and spool stands are mostly lost. The flange-torque image shows a pistol-grip tool that reads more like an impact wrench than a hydraulic torque wrench, while the caption says "hydraulic bolt torqueing". All images are AI-generated, which is acceptable for a labelled demo. |
| Copy quality & specificity | 15 | 13 | Specific and procurement-direct: tolerances, windows, crew sizes and handback results. Case study structures vary (spec column, outcome-led left column, reliability narrative, two-column). "zero" appears 12 times, and several sentences open the same way ("Our rigging and mechanical crews…"). The page 3 schedule is titled "Standard turnaround readiness", which reads generic. The page 2 discipline descriptions are competent but list-like. |
| Evidence accuracy & consistency | 20 | 20 | v2 content.json matches v1 on every factual field (projects, people, workforce, plant, competencies, capabilities, insurances, safety, evidence, contact, ABN/ACN, verified-as-at). Only overview wording and brand/file metadata changed. before.pdf and all four photos are byte-identical to v1. Project values $1.42M + $0.98M + $1.15M + $0.61M = **$4.16M**. Workforce 14+8+6+4+3+3 = **38**; 38 + 62 = 100, consistent with 95+ peak. Hours 96,400 + 108,600 + 121,500 = **326,500**. TRIFR: FY24 1/96,400 = 10.37; FY25 1/108,600 = 9.21; FY26 0.00; cumulative 2/326,500 = **6.13**. Insurance amounts and DD MMM YYYY expiries match ($20M PL 30 Sep 2027, Statutory WA WC 30 Jun 2027, $10M CW 30 Sep 2027, $4.5M plant 30 Sep 2027). Phone (08) 5550 0301, email and .example.com.au web address match. ABN 00 000 000 003 / ACN 000 000 003 marked fictional. The fictional label is on all 6 pages. No testimonials, tender wins, endorsements or genuine-looking certifications; ISO is disclosed as "aligned… not third-party certified". Plant item names are shortened in the table (e.g. "Henderson Overhaul Workshop"), which is fine. |
| Procurement usability | 10 | 9 | Safety with denominators, the insurance and evidence register with statuses, named leaders, the tooling register, contacts, referees policy and QR are all present. Insurance sits on page 6 as the owner directed, and the cover points there. The readiness schedule, a key differentiator, is hard to read at its current size, especially on a phone. |
| Technical (QR, links, fonts, master, phone) | 5 | 5 | Both QR codes decode from the 150 and 300 dpi renders and the supplied page PNGs to `https://anaxabids.com.au/live/vernier-mechanical`. Link annotations: p1 ×2 and p6 ×3 to the live URL, p6 mailto, p6 anaxabids.com.au. No `file:///` links. All fonts are embedded (Type 3 subsets of Space Grotesk and IBM Plex Sans). master.zip opens and matches master/; it contains after.html, build_pdf.py, logos, QR, README and photos/. **Note:** `https://anaxabids.com.au/live/vernier-mechanical` currently returns **HTTP 404** (redbank-civil returns 200). The QR target must be live before this demo is published. The 390px phone QR crops do not decode, which is expected at that size; the clickable link covers phone use. |
| **Total** | **100** | **86** | **FAIL** |

## Checks performed

- Re-rendered after.pdf at 150, 194 and 300 dpi. The supplied pages/after-N.png match the PDF pixel-for-pixel at 194 dpi. All 6 A4 pages and all 6 phone renders were viewed, plus zoomed crops of the schedule, page 5 leadership, page 4 stats, the page 5 photo and the cover footer.
- Measured span sizes with PyMuPDF on every page (see typography notes above).
- Decoded QR codes with OpenCV; listed link annotations; checked font embedding with pdffonts.
- Unzipped master.zip and compared it with master/. **Side effect to disclose:** `master/build_pdf.py` hard-codes `BASE = "/workspace/anaxa-portfolios/v2/shutdown"`, so running it from the unzipped copy rebuilt the deliverable's after.pdf and regenerated pages/*.png. The rebuilt PDF is **pixel-identical** to the reviewed PDF at 150 dpi on all 6 pages, the extracted text is identical, and the links are unchanged. Only the file timestamps and PDF metadata date changed (11:47 AWST). No content changed.
- Compared against v2/civil (Mardella) and v2/mining (Banded Ridge), all pages, and checked sentence overlap across the three texts. No copied sentences; the only overlap is the shared fictional label and "Prepared by Anaxa" footer.

## Required fixes

1. **Page 3, readiness schedule (SVG):** all text renders at 5.55–6.6pt (row titles 6.6, sub-lines 5.85, column heads 6.15, bar labels 5.55). Rebuild it so printed sizes are at least 8pt: set the SVG viewBox to the real drawn width (about 673 × 146 pt at 1:1), or draw the schedule in HTML/CSS at pt sizes. Bar labels and sub-lines must reach 8pt, and the row titles should be about 8.5–9pt. Then check it on the phone render.
2. **Page 5, leadership directory:** ticket sub-lines are 7.8pt. Raise them to at least 8pt (8.5pt preferred). If space is tight, shorten the ticket strings rather than shrinking them.
3. **Page 5, workshop photo:** the panoramic crop cuts through the pipe spool. Recrop so the spool, stands or gantry read as a whole scene, or use a different crop or framing that doesn't slice the subject.
4. **Page 4, lower half:** about 70 mm of empty space sits between case study 04 and the track-record line. Rebalance the page: enlarge or extend the pump photo, give case study 04 more presence, or move the track-record line up so the space looks intentional. Also remove the duplicated "$4.16M" reconciliation (it appears in the track-record line and again in the footer); keep one.
5. **Cover, sameness with Mardella Civil v2:** the cover uses the same structure (logo top-left, notice top-right, kicker, three-line headline, deck, full-bleed photo, three-fact row with hairline dividers, QR). Give Vernier a cover composition of its own while keeping the white/navy engineering aesthetic. For example, lead with a typographic or drawing-sheet treatment, use a vertical or offset photo crop, or set the proof points as a single inline sentence rather than a three-column fact row. Check page 2 as well: its narrative/photo/pull-line arrangement mirrors Banded Ridge page 2, so vary one of them.
6. **Before publication (not a design change):** `https://anaxabids.com.au/live/vernier-mechanical` returns HTTP 404. Publish the labelled living credentials page and re-test the QR and links against the live URL before this demo goes on the site.

## Optional improvements

- Page 6: contact labels and the TRIFR formula note are 7.9pt, and the URL under the QR is 7.6pt. Lift them to 8pt or more.
- Page 4 header: add space between "03 · Rotating Equipment & Utility Turnarounds" and the fictional notice (currently about 5pt).
- Page 4 stat trio and page 3 case 02 stat stack: consider setting these outcomes as a single caption line so they read less like KPI tiles.
- Page 2: the em-dash bullets in the right column of the discipline ledger are slightly fussy. Plain lines or a semicolon list would be calmer.
- Copy: cut some of the 12 "zero"s, vary the repeated "Our … crews" openings, and rename "Standard turnaround readiness" to something specific to Vernier (e.g. "How a Vernier shutdown is prepared, T-12 weeks to T+7 days").
- Imagery: the flange tool reads like an impact wrench. If the image is regenerated, show a recognisable hydraulic torque wrench or tensioner to match the caption.
- Master: make `build_pdf.py` write relative to its own folder so a copy of the bundle can't overwrite the deliverable.
- Logo descriptor "MECHANICAL & SHUTDOWNS" is 5.5pt. Acceptable as part of the logo, but it is illegible on a phone.

## Page notes

- **p1 Cover:** clean, premium, brochure-like. Three proof points sit in a simple hairline row. QR is discreet in the navy colophon. Insurance is correctly moved to p6. Structure is shared with Mardella (fix 5).
- **p2 Profile & disciplines:** strong headline and photo. The discipline ledger is open and typographic, not cards. Body 10–10.4pt; ledger descriptions 9.6pt (above the 9.5pt floor). Similar arrangement to mining p2.
- **p3 Schedule & cases 01–02:** case studies are well written and laid out differently from each other. The schedule text is too small (fix 1).
- **p4 Cases 03–04:** good photo and reliability story. Large empty area at the bottom, duplicated total, tight header gap (fix 4).
- **p5 Workforce, leadership, tooling:** dense but organised. Ticket lines 7.8pt; poor photo crop (fixes 2 and 3).
- **p6 Safety, insurance, evidence, contact:** clear typographic registers, plain-text statuses, correct figures. Minor sub-8pt labels.
