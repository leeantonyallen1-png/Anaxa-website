# Independent Design & Evidence Review 2: Vernier Mechanical & Shutdowns v2

> Fictional illustrative deliverable — no real client data.

- **Reviewer:** independent (did not build this document)
- **Reviewed:** 31 Dec 2026, 12:10 AWST
- **File:** `/workspace/anaxa-portfolios/v2/shutdown/after.pdf`, SHA-256 `868e1800723828ae00ea67831dedf514260f440617864c7f590ae9b09b708fde`
- **Method:** rendered all six pages myself at 150 dpi and viewed each one; viewed all six supplied phone renders and the four source photographs; measured effective type sizes from PDF content-stream transforms; compared content with v1; rebuilt the unzipped master in a temporary folder.

## Verdict

**Total: 86 / 100. FAIL.** All six round-1 design items are resolved, and the PDF's core figures are correct. It does not pass because of new or newly raised issues: three quotations in `improvements.md` do not appear in `before.pdf`, the new cover sentence misattributes company-wide exposure hours to four projects, the new full-height cover crop prints at only 62 ppi, and page 2 sits too close to its footer rule.

| Category | Max | Round 1 | Round 2 | Justification |
|---|---:|---:|---:|---|
| Creative distinctiveness & brand fit | 20 | 16 | 18 | White/navy engineering identity with Space Grotesk and IBM Plex Sans is intact. The vertical split cover is clearly different from Mardella's editorial cover and Banded Ridge's dark photo cover. The readiness schedule and project tolerances make the document specific to a shutdown contractor. Page 2 still resembles the lower half of Mardella page 2 to a degree: a horizontal photo followed by four labelled rows. |
| Editorial layout & typography | 20 | 15 | 17 | All text meets the minimum sizes; each interior page has its own composition; the banned patterns are largely absent. Remaining issues: page 2 ends about 1.2 mm above the footer rule; the cover positioning line leaves "contractor" alone on its own line; several short widow lines elsewhere; page 5 is a dense register with no running text above 8.6pt. |
| Imagery | 10 | 8 | 6 | Coherent cool technical palette, all images labelled illustrative, and the page 5 workshop is now shown whole. The cover photo, which fills 86 × 297 mm, is embedded at 209 × 720 px (62 ppi) and looks soft. The page 2 flange image is visibly artificial and shows a generic pneumatic impact-style tool. |
| Copy quality & specificity | 15 | 13 | 13 | Specific windows, tolerances, constraints and handback results; varied case studies; all 12 uses of "zero" removed. Still some internal-QA wording ("Four reconciled WA shutdowns", "Honest safety denominators.") and the generic heading "Four core mechanical disciplines". |
| Evidence accuracy & consistency | 20 | 20 | 18 | Every listed figure, insurance record and contact matches v1. Two unresolved evidence problems: the cover sentence ties the four showcased shutdowns to 326,500 company-wide hours, and `improvements.md` presents three phrases as quotations that are not in the original. |
| Procurement usability | 10 | 9 | 9 | Schedule is now readable; safety denominators, four insurance policies with expiries, evidence statuses, named leaders, tooling, contacts and QR are all easy to find. |
| Technical | 5 | 5 | 5 | QR codes decode, links are clean, fonts are embedded, and the portable master rebuilds pixel-identically. Phone previews need zooming for body text, as expected for a full A4 page at 390 px. |
| **Total** | **100** | **86** | **86** | **FAIL** |

## Status of round-1 items

| Round-1 item | Status | Verification |
|---|---|---|
| 1. Page 3 schedule too small | **Resolved** | Now HTML/CSS. Printed sizes measured with transforms: column heads and row sub-lines 7.99pt (8pt after rounding), row titles 9.0pt, legend 7.99pt. |
| 2. Page 5 ticket lines 7.8pt | **Resolved** | Ticket lines are 8.5pt. |
| 3. Page 5 workshop crop | **Resolved** | Full 4:3 image, 66 × 49.4 mm. The whole spool, its supports and the gantry are visible. |
| 4. Page 4 empty space and duplicate total | **Resolved** | Pump photo enlarged to 122 mm tall. Case 04 ends around 255 mm and the track-record line follows at about 265–273 mm. The KPI-style highlight row is gone. $4.16M appears once on page 4. |
| 5a. Cover similar to Mardella | **Resolved** | New vertical split: white type column on the left, full-height photo on the right, one proof sentence. See required fixes below for problems introduced by this new cover. |
| 5b. Page 2 similar to Banded Ridge page 2 | **Resolved** | Full-width opening, two-column introduction, inset photo and horizontal ledger rows. Banded Ridge page 2 is now a left-margin mobilisation timeline. |
| 6. Live URL 404 | **Open, pre-publication only** | Still returns 404. Known condition; must be live and retested before publication. |
| Optional: page 6 small text | **Resolved** | Minimum on page 6 is 7.99pt. |
| Optional: page 4 header gap | **Resolved** | 16.5 mm between section title and fictional notice. Page 5 header gap is now the tightest, at about 4 mm. |
| Optional: stat rows, page 2 bullets, repeated "zero", schedule title, portable build script, logo descriptor | **Resolved** | Verified. Logo descriptor is now 8.16pt. |
| Optional: flange-tool image | **Caption only** | Caption changed to "Fitter working on a bolted process pipe flange. Illustrative photography." Image unchanged. Now required; see below. |

## Page-by-page observations

- **Cover:** clean and distinct. Large white gaps are a deliberate split composition (about 43 mm between the fictional notice and the positioning line, and about 41 mm before the contact area), but the positioning line ends with the orphan "contractor". The cover image is soft and the left worker is cut by the vertical crop.
- **Page 2:** open ledger, not cards. Last line "Authority discipline." ends at 279.7 mm of actual ink; the footer rule is at 281.0 mm. Does not overlap, but is too tight.
- **Page 3:** schedule remains understandable without in-bar labels. Each numbered row names its deliverable, the five columns give the time windows, and bar colours match the four-item legend. The navy planning colour and slate QA colour are fairly close, but position and row titles remove any ambiguity. Two rules sit directly under the schedule about 3 mm apart, which looks slightly like a leftover double rule. The case 01 location label leaves "corridor)" on its own line.
- **Page 4:** balanced. The photo bleeds off the left edge and keeps the technician's face. Case 03 metadata leaves "stagger)" on its own line. A gap of roughly 14–22 mm remains beside the shorter right-hand text in case 03, which is acceptable.
- **Page 5:** dense but ordered register. All tooling values match v1. Several one-word final lines ("pool", "pipework", and a few leadership lines). Bottom of the table clears the footer rule by about 2 mm.
- **Page 6:** clear typographic registers. The contact area uses three columns, but only on this page, so it is not a recurring three-column layout.
- **Banned patterns:** no card grids, pills, badges, dashboard stat rows, heavy borders, hazard stripes or oversized QR codes. All caps is limited to the logo.
- No clipping or text outside the 16 mm margins was found. QR sizes are about 20 mm (cover) and 19 mm (page 6).

**URL wrap on page 6:** acceptable. `anaxabids.com.au/live/vernier-` / `mechanical` breaks at an existing hyphen in the slug, keeps both lines at 8pt, and both lines are clickable. The unbroken URL also appears in the adjacent contact column. The right-aligned second line is a little awkward, so widening the column is optional.

**Phone:** viewed `pages/phone-after-1.png` through `phone-after-6.png` (390 × 552). Hierarchy, headings, photos and the schedule structure remain clear. Body text, tables and captions require pinch-zoom, particularly pages 5 and 6; this is normal for fitting a whole A4 page onto a phone and the text remains sharp when zoomed. The QR codes do not decode at full-page phone size, as in round 1; the clickable links cover phone users.

## Type sizes

Measured with PyMuPDF and independently by multiplying each PDF font size by the text and graphics matrices.

| Page | Minimum | Narrative body |
|---|---:|---|
| 1 | 7.99pt | 10.6pt deck; 9.49pt proof sentence |
| 2 | 7.99pt | 10.2pt intro; 9.6pt discipline descriptions |
| 3 | 7.99pt | 10.0pt |
| 4 | 7.99pt | 10.0pt |
| 5 | 7.99pt | directory and tables, 8.1–8.6pt |
| 6 | 7.99pt | 9.6pt safety summary; tables 8.5pt |

No text is below the 8pt floor.

## Imagery

- **Page 2 flange tool:** not very credible for a contractor selling ±0.02 mm alignment, ASME PCC-1 bolting and 12 sets of hydraulic torque tools. The tool is a pistol-grip pneumatic impact wrench with an air hose. The caption change fixes the literal mismatch, but the picture still shows generic assembly work rather than controlled bolting. The flange itself is implausible: stacked circular plates, a small central hole on a closed face, and irregular bolts and nuts. The red isolation device and its tag have illegible pseudo-writing.
- **Cover:** two posed workers looking at a tablet; hands around the tablet are somewhat fused. It reads as a generated stock scene, and the low resolution makes it worse.
- **Page 4 pump:** the machine and laser-alignment setup look somewhat synthetic, with odd yellow support posts, but it communicates the right task. Hands are acceptable.
- **Page 5 workshop:** the most convincing of the four; clean, slightly synthetic, with no obvious broken details.
- No real company logos or readable branding found. All images are declared AI-generated in the photo credits and labelled illustrative on the pages.

## Evidence

- Projects: $1.42M + $980K + $1.15M + $610K = **$4.16M**.
- Hours: 96,400 + 108,600 + 121,500 = **326,500**. Incidents: **0 LTI, 1 MTI, 1 RWI**. TRIFR: FY24 **10.37**, FY25 **9.21**, FY26 **0.00**, cumulative **6.13**.
- Workforce: 14 + 8 + 6 + 4 + 3 + 3 = **38** core, plus **62** casual; **95+** peak.
- Phone: **(08) 5550 0301**, marked fictional.
- Insurance: Public & Products Liability $20,000,000, 30 Sep 2027; Workers' Compensation Statutory WA, 30 Jun 2027; Contract Works $10,000,000, 30 Sep 2027; Plant, Workshop & Specialist Tooling $4,500,000, 30 Sep 2027. All match v1 and use FICT- references.
- Other evidence-register entries, people, project details and tooling match v1. content.json factual fields are unchanged from v1.
- Fictional label appears on all six pages. No testimonials, endorsements or tender wins. ISO alignment is explicitly "not third-party certified". No private or unrelated names found.
- **Cover contradiction:** "Four reconciled WA shutdowns totalling $4.16M, delivered across 326,500 exposure hours with 0 LTI…" reads as though those four shutdowns accumulated 326,500 hours. The printed project hours are 5,280 + 4,120 + 3,840 = 13,240, and the Kwinana case gives none. 326,500 hours is the company-wide FY24–FY26 total.

### improvements.md quotes checked against pdftotext of before.pdf

| Quoted text in improvements.md | Result |
|---|---|
| '0 LTIs / fully insured' | Acceptable as a combined heading; both phrases occur. |
| '0 LTIs' | Present, page 3. |
| 'fully insured' | Present, page 3: "is fully insured for industrial maintenance…". |
| 'certified quality systems' | **Not present.** Page 3 says "We operate an internal HSEQ management system aligned with Australian industry standards…". The original does not claim certification, so this misdescribes it. |
| '0 LTI' (procurement paragraph) | Singular form of the same claim; general wording, acceptable. |
| 'all types of shutdowns' | **Not present.** Page 1 says shutdown crews are available for "planned and unplanned plant outages". |
| 'experienced team' | Present, page 1. |
| 'experienced trades and modern equipment' | **Not present.** Original describes a core team and its workshop and equipment in different words. |

The same inaccurate quotes are stored in `content.json` under `improvements`. The unquoted descriptions of the original (three pages, no exposure hours, no policy limits or expiries, no project values) are otherwise accurate. `before.pdf` is identical to the v1 original.

## Technical

- Six A4 pages (594.96 × 841.92 pt).
- Both QR codes decode to `https://anaxabids.com.au/live/vernier-mechanical` at 150 and 300 dpi.
- Link annotations: live credentials URL, the fictional mailto address, and `https://anaxabids.com.au/`. No `file:///` links in the PDF or HTML.
- All fonts embedded (Space Grotesk, IBM Plex Sans).
- `master/master.zip` extracts cleanly; every extracted file matches the current master and photos. Rebuilt with default paths inside `/tmp`: all six pages pixel-identical, extracted text and links identical. Supplied page and phone renders also match my renders. Original deliverable was not modified.

## Required fixes

1. **improvements.md and content.json:** replace the three inaccurate quotations with verbatim text from `before.pdf` or unquoted paraphrase: 'certified quality systems' → e.g. "an internal HSEQ management system aligned with Australian industry standards"; 'all types of shutdowns' → e.g. "planned and unplanned plant outages"; 'experienced trades and modern equipment' → e.g. "Our experienced team of tradespeople".
2. **Cover evidence sentence:** separate the four projects from the company-wide safety record. For example: "Four WA shutdowns worth $4.16M. 0 LTI across 326,500 company hours (FY24–FY26); 38 core trades scaling to 95+ at peak." Keep the cover at three proof points or fewer.
3. **Cover image resolution:** replace the 209 × 720 px cover crop with a portrait image or composition giving at least 150 ppi (preferably 300) at the printed size. A 297 mm tall panel needs at least about 1,755 px of height.
4. **Page 2 flange image:** replace it with a technically coherent image of controlled bolting using a recognisable hydraulic torque wrench or tensioner, and caption it accurately; or drop the image and use the space for a full-width editorial treatment.
5. **Page 2 footer clearance:** shorten discipline 04 by one line or tighten its spacing so that at least 3 mm remains between the last line and the footer rule, without reducing type sizes.
6. **Before publication:** publish the living credentials page and retest both QR codes and links. Rebuild the PDF, page renders and master.zip after editing, and send for independent re-review.

## Optional notes

- Rebalance the cover positioning line to avoid the single word "contractor".
- Fix minor widows: page 3 "corridor)", page 4 "stagger)", page 2 "logs." and "equipment", and the one-word lines on page 5.
- Remove one of the two rules at the bottom of the page 3 schedule.
- Rename "Four core mechanical disciplines" to something specific, such as "From Henderson workpacks to site handback", and change "Honest safety denominators." to a more natural heading such as "Three years of safety records."
- Widen the page 6 QR column so the URL sits on one line, or left-align both lines.
- Shorten the page 5 and page 6 header titles slightly to give more room before the fictional notice.
