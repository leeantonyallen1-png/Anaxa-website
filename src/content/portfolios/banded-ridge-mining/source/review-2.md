# Independent Design & Evidence Review 2 — Banded Ridge Mining Services (v3 "Pilbara Field Dossier")

**Document:** `/workspace/anaxa-portfolios/v2/mining/after.pdf` (6 pages, A4)
**SHA-256:** `d202d80bc89cc905666c5d55a9e6fc936860c4fff89dae34d9820ed4b8675b12`
**Master zip SHA-256:** `4bdf60c963ab2b9c82e5c3bf5878c2020a7c33392d7229812dff33f21bf27af0`
**Reviewer:** independent design and evidence review, round 2 (not the builder). No portfolio files were edited.
**Date:** 31 Dec 2026 (AWST)

## Verdict

**Total: 90 / 100 — PASS, subject to the pre-publication conditions below.**

The round-1 critical failure, cross-portfolio sameness, is resolved. Banded Ridge now has its own cover, typography, grid and page rhythm. Facts reconcile, fictional labels appear on all six pages, and the master rebuilds exactly. This pass approves the design and content for presentation; it does not authorise publication before the conditions at the end are completed, including completing the two photo licence credits.

## What was inspected

- Rendered all six pages independently with `pdftoppm -r 150` and viewed every page. Also rendered and viewed all six pages at 390 px phone width, individually and as a contact sheet.
- Measured effective type sizes by parsing the PDF content stream (font size × text matrix × graphics transform) and cross-checked with PyMuPDF.
- Compared PDF text and current `content.json` against v1, the previous v2, `before.pdf`, the master and the builder's revision notes.
- Inspected all six source photographs and detail crops; checked both Wikimedia Commons pages and the Creative Commons licence terms.
- Decoded both QR codes, inspected link annotations and fonts, extracted `master.zip` to a temporary folder and rebuilt it.
- Compared against Mardella and against Vernier as it stood at 12:04 AWST (Vernier PDF timestamp 12:03 AWST).

## Rubric

| Category | Weight | Score | Justification |
|---|---:|---:|---|
| Creative distinctiveness & brand fit | 20 | **18** | Dark charcoal cover, condensed Barlow headings, left margin rails and a full-bleed fleet photograph make a credible mine-services field dossier. Clearly separate from Mardella's light serif monograph and Vernier's white and navy engineering layout. Residual similarities are minor: the interior ground is still a light warm stone, and both Mardella and Banded Ridge close on a dark contact panel with the QR at the right. |
| Editorial layout & typography | 20 | **18** | All main body text is 10–11 pt and nothing is below 8.2 pt. Pages vary: vertical mobilisation route, photo-led fleet page, three differently arranged case studies, personnel and safety registers, compliance and contacts. No clipping or overlapping text. Deductions: page 4 heading sits about 2.1 mm from the adjacent date line; page 5 is dense and its caption nearly reaches the footer; page 6 breaks the phone number and live URL awkwardly; the cover still has a dark gap above the lower credentials area. |
| Imagery | 10 | **8** | Two real documentary photographs replace the glossiest earlier images, and the duplicate grader scene is gone. Every image is labelled illustrative. The cover photograph is darkened until much of the pit detail is lost, with a hard horizontal cut under the top band. The page 3 dump truck and page 4 golden-hour grader scene remain somewhat polished and recognisably generated. The page 5 photograph is small. No readable brand marks or garbled text found. |
| Copy quality & specificity | 15 | **14** | Specific to this operator: Wedgefield and West Kalgoorlie yards, nine fitters, own prime mover, Schedule 26 supervision, haul-road crossfall, ROM pads and scoped availability. Passes the golden rule. Minor deductions: cover and page 3 both begin on "Owned mine-spec plant"; "Banded Ridge is structured to remove that exposure" and "backed by 0.00 LTIFR" are slightly stiff; page 4 "Verified Delivery" is a little awkward in a fictional demo. No slogans. |
| Evidence accuracy & consistency | 20 | **19** | All material figures match v1 and reconcile (see below). One point deducted because the fictional MTI description was rewritten, and page 2 adds a few procedural details not present in v1. These are consistent within the current deliverables and acceptable for this labelled fictional demo. |
| Procurement usability | 10 | **9** | Buyers can find mobilisation, owned plant, three projects, people, safety denominators, insurance amounts and expiries, evidence status and contacts. The page 6 phone number and live URL are split mid-detail, which makes them slightly harder to copy. |
| Technical | 5 | **4** | QR codes, links, embedded fonts and master rebuild all pass. One point deducted for the 6.4 MB PDF and because the QR cannot be decoded when the whole page is shown at 390 px phone width. The known 404 is recorded separately as a pre-publication condition. |
| **Total** | **100** | **90** | **PASS** |

## Specific checks

### 1. Workforce — passed
- v1 `content.json` already stores six categories: 38 plant operators, 9 HD diesel fitters and auto-electricians, 6 WA Schedule 26 statutory supervisors, 5 HSEQ/training/mobilisation coordinators, 4 yard logistics and heavy haulage staff, and 2 operations and commercial management.
- The v1 summary groups the last three as 11 support and management staff: 38 + 9 + 6 + 11 = 64. The new 38 + 9 + 6 + 5 + 4 + 2 = 64 is the same data shown in more detail.
- Page 5 shows these six rows and totals 64. The competency table shows 44 RII VoCs (38 operators + 6 supervisors) and 6 Schedule 26 supervisors, not double-counted. Cover, page 2 ("nine heavy-duty diesel fitters and auto-electricians") and current `content.json` agree. `before.pdf` uses the same 38/9/6/11 grouping.

### 2. Real mine photographs and licences — association passed; attribution partial
- **Cover:** Wikimedia Commons confirms Fimiston Open Pit, Alexey V. Kurochkin, CC BY-SA 4.0. The printed caption reads: "Illustrative WA open-pit photography (Wikimedia Commons, CC BY-SA 4.0, Alexey V. Kurochkin) — no real client site depicted."
- **Page 5:** Wikimedia Commons confirms Cloudbreak Mine, Geez-oz, CC BY-SA 3.0. The printed caption reads: "Above: Pilbara ironstone terrain and remote infrastructure (Wikimedia Commons, CC BY-SA 3.0, Geez-oz). Illustrative photography — no real client site."
- Neither the PDF nor the surrounding copy names Fimiston, Super Pit, Cloudbreak, Fortescue or any mine operator. Page 4 case studies use only generic client descriptors, and its notice states that no real mining companies, endorsements or tender wins are claimed or implied. Neither real photograph is placed beside a case study. No implied association requiring removal of the photographs was found.
- Author, general source and licence name **are printed in the PDF itself**, next to each image.
- The credits are nevertheless incomplete against the licence texts. CC BY-SA 4.0 §3(a)(1) requires a URI or hyperlink to the licensed material where reasonably practicable, an indication that the material was modified, and the licence text or a URI/hyperlink to the licence. CC BY-SA 3.0 §4(c) refers to the title of the work and any URI specified by the licensor, and the licence must be provided or linked. The PDF has none of these links and does not say the images were cropped or darkened. The cover image was heavily cropped and darkened; the page 5 image was tightly cropped. Complete this before publication.

### 3. AI-generated photographs — passed with minor reservations
- **fitter-workshop.jpg (page 2):** documentary overcast scene. Gloved hands are plausible, the face is natural, and the dense hose assembly is believable. No logo or readable text.
- **fleet-adt.jpg (page 3):** clean, evenly lit and the most obviously generated of the set. Wheel arrangement and tray are coherent enough at page size. No brand marks or text.
- **hero-haul-road.jpg (page 4):** cinematic golden-hour scene with a plausible grader and water cart. Only one grader-and-water-cart image remains. No brand marks.
- **rom-pad.jpg (page 4):** plausible loader and excavator on a stockpile site. The loader's front attachment is slightly ambiguous, but this is not noticeable at the printed size. No brand marks.
- All four carry generated-media metadata and are labelled "Illustrative" in their printed captions. The previous glossy pre-start muster is removed. None is bad enough to require replacement, although these images are the main remaining trace of the generated look.

### 4. Pull quote — passed
- Page 2 attributes the quote directly to **Darren Kellett, Fleet & Maintenance Superintendent**, who is listed on page 5 as a company employee. It describes the company's own dispatch practice and contains no praise from a client.
- Page 2 carries "Fictional illustrative deliverable — no real client data" in its footer. The quote's wording is new compared with v2, which is acceptable because it remains a labelled fictional staff statement.

### 5. MTI wording — passed
- Current PDF, master HTML, `content.json` and `improvements.md` all describe the minor forearm burn from a hot hydraulic fitting during a Wedgefield workshop hose changeout. No current deliverable retains "laceration"; the old wording remains only in historical v1/v2 files. `before.pdf` does not describe the injury.
- Page 5: CY 2025 has 144,000 hrs and 1 MTI; CY 2026 has 152,000 hrs and 0 MTI. Total 296,000 hrs, 1 MTI, 0 LTI, 0 RWI. TRIFR = 1 × 1,000,000 / 296,000 = **3.38**; 2025 TRIFR = **6.94**.
- This was a deliberate change to fictional demo data. Do not make an equivalent change to a real client's safety record.

### 6. Other facts — passed
| Check | Result |
|---|---|
| Fleet | 4 + 6 + 5 + 4 + 3 + 6 = 28 owned units; remote support 2 + 1 + 2 + 1 = 6. Matches v1. |
| Availability | 94.2% fleet-wide mechanical availability, all 28 units, 01 Jan 2026 – 31 Dec 2026. 96.1% BR-CS-01 project mechanical availability, 7 machines on BR-CS-01 only, 01 Feb 2025 – 31 Oct 2026. Page 4 repeats the project scope correctly. |
| Projects | $4.85M + $3.90M + $2.70M = $11.45M. |
| Project hours | 75,600 + 60,480 + 24,000 = 160,080. 144,960 in 2025–2026 + 15,120 in 2024 = 160,080. |
| Company hours | 144,000 + 152,000 = 296,000; also 144,960 + 151,040 = 296,000. |
| Insurance | Public & products liability $20,000,000, 30 Sep 2027, Document-Reviewed. Workers' compensation Statutory (WA), 30 Jun 2027, Document-Reviewed. Mobile plant $15,000,000, 30 Sep 2027, Document-Reviewed. Professional indemnity $5,000,000, 30 Sep 2027, Client-Supplied. All four references match. |
| Evidence register | All 8 records, references, expiries and statuses match v1. Status abbreviations on page 6 are defined beneath the table. No ISO certification claimed. |
| Contact and identity | +61 8 0000 0200 (fictional); tenders@bandedridgemining.example.au; ABN 00 000 000 002 (fictional); ACN 000 000 002 (fictional). Matches v1. |
| People | Names, roles, experience and tickets match v1. |
| Structured data | Diff of v1 and current `content.json`: apart from brand, file paths and marketing copy, only the overview wording and the MTI note changed. |
| Labels and privacy | Fictional label on every page and in PDF metadata. No Lee Allen, Atlas Copco, Candela, pricing or GST wording. |
| Before document | `before.pdf` is identical to v1's before document. |

### 7. Design and comparison
- No card grids, pills, decorative badges, hazard stripes or generic icons. Capital letters are mostly the wordmark and industry abbreviations. No repeated three-column layout.
- The dark-headed tables use very subtle alternating tones. They read as procurement registers rather than a dashboard. Page 5 is the most table-heavy page, and its leadership section is a 2×2 arrangement, but the bios are open text under thin rules rather than boxed cards.
- The dark cover reads as a premium brochure: clear wordmark, strong headline, one proof sentence, restrained QR at bottom left, and no insurance or detailed schedules. Its weakness is the murky treatment of the photograph. Cover text contrast is adequate (measured 5.15:1 or higher).
- **Mardella:** light paper, Newsreader serif, serif headlines, pale hairline tables. **Vernier (current snapshot):** white and navy, Space Grotesk, split cover with a vertical photograph, timeline and engineering schedule. Vernier now also places its cover QR at bottom left, but the overall covers are clearly different.
- **Phone:** at 390 px full-page width, headings are clear and body text is small but readable with a little zoom. Tables on pages 5 and 6 and the left-rail notes need zooming, which is normal for an A4 PDF. The supplied phone renders are 900 px wide.

### 8. Type sizes
Parsed the content stream directly. Chrome stores nominal sizes under a 0.75 scale transform; effective size = stored size × 0.75.

| Page | Minimum | Main running text | Other text |
|---|---:|---|---|
| 1 | 8.20 pt | 11.00 pt | Cover notice 8.5 pt; credit and logo subline 8.2 pt |
| 2 | 8.20 pt | 10.00 pt, including all mobilisation steps | Pull quote 9.60 pt; yard notes 8.30 pt |
| 3 | 8.20 pt | 10.00 pt capability descriptions | Photo overlay intro 9.50 pt (a short deck); availability note and fleet table 8.60 pt |
| 4 | 8.20 pt | 10.00 pt case narratives and outcomes | Client/crew metadata 8.60 pt |
| 5 | 8.20 pt | 10.00 pt leadership bios | Tickets 8.30 pt; incident note and some tables 8.60 pt; left-rail notes 8.30 pt |
| 6 | 8.20 pt | 10.00 pt contact details | Tables 8.30–8.60 pt |

No text is under 8 pt. The previous undersized running text is fixed. Some secondary explanatory text is still set at table or caption size; this is within the standard's minimums but is noted below.

### 9. Technical
- Both QR codes decode from my 150 dpi renders to `https://anaxabids.com.au/live/banded-ridge-mining`. The symbol itself is about 18 mm wide and the white padded square is 23 mm, which is discreet.
- Both 900 px phone renders decode when the QR area is cropped. At 390 px full-page width, OpenCV did not decode either code.
- Links: page 1 has two links to the live page; page 6 has two links to the live page, `mailto:tenders@bandedridgemining.example.au`, and `https://anaxabids.com.au/`. No `file:///` links were found in annotations or PDF objects.
- All 10 embedded font subsets are present: Barlow Condensed, Barlow and DM Mono.
- `master.zip` extracts cleanly (14 files), and its contents are identical to `master/`. Running `build.sh` produced a PDF whose six rendered pages are pixel-identical to `after.pdf`. Supplied page renders are also identical to mine.
- The zip does not bundle font files. Barlow and DM Mono must be installed on the machine that rebuilds it.
- **File size:** 6,411,389 bytes (6.4 MB). It is under common 10–25 MB email attachment limits, so it can be emailed, but it should be optimised before web publication. Most of the size comes from two Flate-compressed images on pages 1 and 3 (about 1.49 MB and 2.98 MB); page 3 enlarges a 1280 px source to 2481 px. In a temporary copy, converting only those two images to 200 dpi JPEG reduced the file to about 2.64 MB, retained text and links, and both QR codes still decoded. A broader automatic rewrite reduced it to about 2.12 MB but damaged the cover render and its QR, so any compressed output must be rechecked.

## Status of round-1 items

| # | Round-1 item | Status |
|---|---|---|
| 1 | Cross-portfolio sameness (critical) | **Resolved.** Different cover concept, type genre, grid and page rhythm. Interior ground is still light warm stone, but the overall system is distinct. |
| 2 | Page 3 capability copy at 9.49 pt | **Resolved.** 10.0 pt. The photo overlay intro on page 3 is 9.50 pt; see optional notes. |
| 3 | Page 2 mobilisation steps and four columns | **Resolved.** Vertical four-stage route at 10.0 pt. |
| 4 | Page 4 outcome bullets and repeated lists | **Resolved.** 10.0 pt; prose, numbered outcomes and a shaded field-log panel are visually different. |
| 5 | Page 5 bios at 8.4 pt | **Resolved.** 10.0 pt. |
| 6 | Captions, footers and table headers below 8 pt | **Resolved.** Minimum 8.20 pt. |
| 7 | Cover empty lower band | **Mostly resolved.** New cover composition; about 25–29 mm of dark space remains between the photo credit and the lower credentials divider. Not blocking. |
| 8 | Page 6 gap, three columns and URL margin | **Resolved.** Two-part contact panel; URL is well inside the right margin. The URL now wraps awkwardly instead. |
| 9 | Pull-quote attribution | **Resolved.** Direct attribution to Darren Kellett and his role. |
| 10 | Shared page 2 opening | **Resolved.** Rewritten. |
| 11 | Page 3 headline | **Resolved.** Slogan and 2×2 capability grid removed. |
| 12 | Live credentials page and phone QR | **Outstanding pre-publication condition.** URL still returned 404. Phone-cropped QR now decodes in the 900 px renders. |
| 13 | Duplicate imagery and glossy muster (recommended) | **Resolved.** |

## Required fixes before publication

1. **Complete photo attribution inside the PDF (pages 1 and 5, or one credits line).** Keep the existing author, Wikimedia Commons and licence text. Add a clickable link from each credit to its Wikimedia Commons file page (the URLs are in `master/photos/CREDITS.md`), and a link to `https://creativecommons.org/licenses/by-sa/4.0/` or `https://creativecommons.org/licenses/by-sa/3.0/` respectively. Add a short modification note such as "cropped and toned" on the cover and "cropped" on page 5. Use hyperlinks rather than printing the mine names in the captions, to keep the visible pages free of any suggested client association. Carry the same credits onto the living page if it displays these photographs.
2. **Publish and retest the live credentials page.** See pre-publication conditions.

No other evidence, privacy or critical design fix is required before presenting this version.

## Pre-publication conditions

- Deploy the labelled living page at `https://anaxabids.com.au/live/banded-ridge-mining`, which returned **HTTP 404** during this review. Confirm it shows the current v3 content, including the updated MTI wording, then re-decode both QR codes and click every link.
- Complete the licence credits in required fix 1.
- Publish only the approved, clearly labelled fictional demonstration, after Lee's approval to merge and deploy.

## Optional notes

1. **Compress the PDF** to around 2.5–3 MB by converting the page 1 and page 3 images to JPEG, then recheck all pages and both QR codes. Ideally add this as a post-processing step in `build.sh`.
2. **Cover:** lighten the upper part of the pit photograph and let it run to the top edge behind the wordmark, removing the hard horizontal cut. Use some of the empty dark space below to enlarge the photograph. Keep the page 4 heading and date line apart by moving the date line or shortening the heading; there are only about 2 mm between them.
3. **Page 6:** keep the phone number `+61 8 0000 0200 (fictional)` on one line, and break the live URL after a slash or place it across a wider line.
4. **Page 5:** increase spacing between the left-rail caption and the footer. Consider enlarging or removing this small photograph, which adds little procurement information. Raise the page 3 availability note and page 5 incident disclosure toward 9–10 pt if space allows, and raise the page 3 overlay intro from 9.50 to 10 pt.
5. **Copy:** give page 3 a heading that does not repeat the cover's "Owned mine-spec plant". For strict traceability to v1, record or remove the new page 2 details (washdown and weed-hygiene certificates, the new Kellett quote, and the revised mobilisation day ranges). Neither conflicts with existing facts.
6. **Master portability:** bundle the Barlow and DM Mono font files (both SIL Open Font License) or document where to install them. The standalone `logo-dark.svg` and `logo-light.svg` still specify Source Serif Pro and Source Sans Pro; the PDF itself uses Barlow Condensed and Barlow for the wordmark.
