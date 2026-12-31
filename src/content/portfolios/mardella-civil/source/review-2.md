# Independent Design & Evidence Review 2 — Mardella Civil & Earthworks (v2)

**Reviewer:** independent (not the builder). Read-only review; no portfolio file was edited other than writing this report.  
**Date:** 31 Dec 2026 (AWST)  
**Document:** `/workspace/anaxa-portfolios/v2/civil/after.pdf` (6 pages, A4, 594.96 × 841.92 pt)  
**SHA-256:** `fcba3293f51651c1c4ca7b105beb310a123ad158793e280af8dcf25ac62028e7`  
**Previous result:** 85 / 100, FAIL.

## Verdict

**Total: 90 / 100 — FAIL**

The revised design is substantially better, and all 15 required design and content items from round 1 have been addressed. The document still cannot be delivered: improvement 1 in both `improvements.md` and `content.json` attributes a quotation to `before.pdf` that does not exist there. That is an unresolved evidence failure. Enlarging the type has also pushed content into the footers on pages 2, 5 and 6 and the header beyond the right margin on page 4.

## Rubric

| Category | Round 1 | Round 2 | Justification |
|---|---:|---:|---|
| Creative distinctiveness & brand fit | 16 | **18 / 20** | The warm limestone, jarrah and terracotta monograph, with Newsreader and IBM Plex Sans, suits a south-east Perth civil contractor. Mardella's identity leads; Anaxa appears only as a page 6 credit. Page 2 now follows the order of civil works. The current sibling portfolios have quite different covers and type. A few shared conventions remain: running headers, narrow left sidebars and dark closing contact panels. |
| Editorial layout & typography | 15 | **16 / 20** | Six varied compositions on a consistent grid. All type now meets the minimums. The statistic rows are gone, and there are no card grids, pills, badges, heavy borders or excessive capitals. Deductions for the footer collisions on pages 2, 5 and 6, the overflowing page 4 header, several poor line breaks, and case-study narrative mostly set at 9.64–9.8 pt rather than 10–11 pt. |
| Imagery | 8.5 | **9 / 10** | Coherent sunlit WA earthworks photography, labelled illustrative each time and credited as custom-generated. The page 5 depot image is now full-bleed and shows the excavator booms intact. The narrow page 2 grader band is deliberate and readable, though it cuts through the grader cab. Page 4 is appropriately text-led. |
| Copy quality & specificity | 13 | **14 / 15** | Concrete locations, quantities, constraints, methods and outcomes, written for estimators and project directors. The previous slogan-like headings are gone, and the Armadale outcomes are now prose. Some redundant or stiff phrasing remains ("Handed over 9 calendar days early ahead of…", "0 utility strikes were recorded"). |
| Evidence accuracy & consistency | 18.5 | **18.5 / 20** | Every figure in the PDF reconciles with v1, and the rename is consistent. Improvement 2 now correctly describes the original project table. Improvement 1 still invents a quotation from the original in both `improvements.md` and `content.json`. |
| Procurement usability | 9 | **9.5 / 10** | Plant, workforce, personnel, insurance limits and expiries, evidence status, safety denominator, project ledger and contacts are all easy to find. The ledger is now clean to scan. Contact details on page 6 are 8.5 pt, which is acceptable but slightly small for information a buyer must copy. |
| Technical | 5 | **5 / 5** | Both QR codes decode, all links are correct, fonts are embedded, and the unzipped master reprints identically. |
| **Total** | **85** | **90 / 100** | **FAIL — unresolved evidence failure and required layout fixes** |

## What was inspected

- All six pages rendered independently at 150 dpi with Poppler and viewed in full, plus 200 dpi crops of the tight footers and the page 4 header.
- All six supplied `pages/phone-after-N.png` files (390 × 552 px), and the original `before.pdf` text and its first page.
- Effective type sizes from PyMuPDF spans, checked against a separate parse of the PDF content stream: font operand multiplied by the cumulative transformation. The usual scale is 0.75 (0.24 × 3.125); SVG logo text is slightly different. Both methods agree.
- v1 `content.json` and v1 PDF, v2 JSON, improvements, both master archives and a fresh print of the unzipped master.
- Current in-progress versions of v2 mining and v2 shutdown.

## Type sizes

| Page | Smallest text | Running text |
|---|---:|---|
| 1 | 8.10 pt | Intro 10.5 pt |
| 2 | 8.10 pt | Main narrative and capability sequence 10.0 pt; margin notes 9.70 pt |
| 3 | 8.10 pt | Case narratives 9.80 pt; outcomes 9.64 pt |
| 4 | 8.10 pt | Intro 12.5 pt; case narratives 9.75 pt; outcomes 9.64 pt |
| 5 | 8.10 pt | Introductions 10.0 pt; competencies 9.60 pt; tables and personnel 8.5–8.8 pt |
| 6 | 8.10 pt | Safety statement 13.0 pt; notes and enquiry paragraph 9.60 pt; register 8.2–8.3 pt; contact details 8.5 pt |

No text is below 8 pt, including the logo subtitles (8.77 pt on page 1, 8.14 pt on page 6). No running text is below 9.5 pt. Text under 9.5 pt is confined to captions, labels, metadata, tables, registers, personnel records and running headers and footers.

## Status of round-1 items

| # | Round-1 item | Status | Verification |
|---|---|---|---|
| 1 | Page 5 plant and workforce introductions | Resolved | Both 10.0 pt. |
| 2 | Page 5 competencies | Resolved | 9.60 pt. |
| 3 | Page 5 personnel tickets and experience | Resolved | Both 8.60 pt; roles 8.80 pt. Experience is plain text under each role. |
| 4 | Pages 5 and 6 table headers | Resolved | 8.30 pt. |
| 5 | Page 6 insurer descriptors | Resolved | 8.20 pt. |
| 6 | Page 4 ledger note | Resolved | 8.30 pt. |
| 7 | Page 1 proof-line captions | Resolved | 8.30 pt; QR label 8.60 pt. |
| 8 | Page 1 colophon, QR URL and fictional notice | Resolved | 8.10–8.20 pt, in darker `#55625D` (6.02:1 on limestone). Logo subtitles enlarged. |
| 9 | Page 4 statistic strip | Resolved | Replaced by a serif sentence retaining 82,500 m³, 2,020 m and 0 strikes. |
| 10 | Page 6 safety statistic row | Resolved | Replaced by prose retaining all figures, with the denominator note. |
| 11 | Page 2 capability grid | Resolved | Vertical sequence: Clearing, Drainage, Pavements, Handover, with italic labels and prose. Its final line now collides with the footer (new fix 2). |
| 12 | Page 4 ledger wraps | Resolved | Every Dates and Key Verification cell is on one line. Mundijong breaks between balanced phrases. |
| 13 | Page 6 contact hyphen breaks | Resolved | "self-performed" and "schedule-of-rates" are each intact. |
| 14 | Page 3 streetscape caption | Resolved | One line. The drainage caption is balanced. |
| 15 | Improvement 2 description of the original | Resolved | Matches `before.pdf` page 2: five service bullets and a four-row project table. |
| 16 | Live credentials URL | Pre-publication condition | Still HTTP 404 when checked. Not counted as a design failure. |

The builder's other optional changes were also verified: depot crop, removal of the cover QR frame, darker muted text, rewritten headings and the staff rename.

## Evidence checks

- **Projects:** $2.62M + $2.04M + $1.78M + $1.42M = **$7.86M**. Locations, dates, clients described by sector, quantities and outcomes match v1. Byford 48,000 m³ + Kwinana 34,500 m³ = 82,500 m³; 1,180 m + 840 m = 2,020 m.
- **Workforce and plant:** 3 + 3 + 14 + 4 + 2 = **26 staff**; 2 + 3 + 1 + 2 + 2 + 3 + 1 + 2 = **16 owned units**. Each plant specification matches v1.
- **Safety:** 01 Jan 2025 – 31 Dec 2026, **104,800 hours**, **0 LTI**, **1 MTI**, 0 RWI, 1 TRI. LTIFR 0.0; TRIFR = 1 / 104,800 × 1,000,000 = 9.54, correctly reported as **9.5**. 0 utility strikes.
- **Insurance and records:** public and products liability $20,000,000, 30 Sep 2027; workers' compensation Statutory (WA), 30 Jun 2027; contract works $5M / fleet $4.2M, 30 Sep 2027; commercial motor $30,000,000, 30 Sep 2027; VOC register 31 Mar 2027; HSEMS and QMS 15 Aug 2027. All references and Document-Reviewed / Client-Supplied statuses match v1.
- **Contacts:** (08) 5550 0140 and 0491 570 142, both marked fictional; email uses the reserved `example.com.au` domain. Depot and ABN/ACN match v1.
- **Rename:** Priya Subramanian is now **Hannah Whitfield**, HSEQ, Quality & Pre-Qualification Coordinator, in the PDF, master HTML and `content.json`, with the same recorded experience and tickets. The old name remains only in the historical review and revision notes. Neither sibling PDF currently uses Hannah Whitfield.
- **Fictional labelling:** every page carries "Fictional illustrative deliverable — no real client data". All photographs are captioned or labelled as illustrative. No testimonials, endorsements or tender wins. ISO wording explicitly says the internal systems are non-certified.
- **Privacy:** no Lee Allen, Atlas Copco, Candela, pricing or GST content found in the PDF or its metadata.
- **Improvements:** `before.pdf` is identical to the v1 original. Improvements 2 and 3 accurately describe pages 2 and 3. Improvement 1 does not accurately describe page 1 (new fix 1).

## Technical checks

- QR codes on pages 1 and 6 decode to `https://anaxabids.com.au/live/mardella-civil` from my 150 dpi render, a 300 dpi render, the supplied A4 renders and the reprinted master. Each code is 18.5 mm wide.
- 11 link annotations: 9 to the Mardella live page, 1 `mailto:estimating@mardellacivil.example.com.au`, and 1 to `https://anaxabids.com.au/`. No `file:///` links.
- Newsreader and IBM Plex Sans are embedded as Type 3 subsets. All fonts listed by `pdffonts` are embedded.
- `master.zip` passes its integrity test; all 12 files match the working files, and the duplicate `master/master.zip` is identical. Chrome print of the unzipped `master/after-master.html` gives identical text, links and pixels on all six pages at 150 dpi.
- **Phone:** the supplied phone renders match the current PDF. Headlines and the overall structure are clear. Main paragraphs can be read with some effort, while the 8–8.8 pt tables, captions and fictional labels are too small to read comfortably when the whole page is fitted to 390 px. The phone QRs do not decode at that thumbnail size. This is largely inherent to fitting A4 onto a phone; the website viewer should allow zooming and open the full-resolution pages.

## Copy, golden rule and sameness

The golden rule passes. The document depends on Mardella's South Western Highway depot, its 26-person direct crew and 16 owned machines, its limestone sub-base and DN300–DN900 drainage work, and four named local packages in Byford, Mundijong, Armadale–Kelmscott and Kwinana. Changing only the company name would leave those specific details contradicting another firm.

At the time of review, Banded Ridge uses a dark full-page photographic cover, condensed Barlow type and a field-document style. Vernier uses a split navy-and-white vertical cover and an engineering layout. Neither repeats Mardella's new page 2 sequence exactly, although Vernier page 2 also uses a vertical list under a similar "four core disciplines" heading. Shared wording is limited to required notices and standard evidence terminology. Both sibling documents are still being revised, so the final cross-portfolio check remains necessary.

## New required fixes

1. **Evidence — correct improvement 1 in `improvements.md` and v2 `content.json`.** Both quote the original page 1 as opening with "Reliable Earthworks. Built to Last." That phrase appears nowhere in `before.pdf`. Page 1 opens with "ABOUT OUR COMPANY" and generic paragraphs about being a proud WA contractor, delivering "quality, reliable, and cost-effective civil works", with "approximately 26 staff", followed by a "Vision & Values" list. `improvements.md` also says page 1 had "zero workforce/plant/safety proof", although it mentions approximately 26 staff, a modern fleet and safety commitments. Rewrite both descriptions using the actual wording, for example: original page 1 used generic company and values copy, with no project results, insurance limits, safety hours or live verification link.
2. **Page 2 — remove the footer collision.** The footer rule at y = 794.2 pt runs through the final word "clearance." Cut or shorten two to three lines from the capability sequence or the upper introduction so the content ends at least 8–10 pt above that rule. Keeping the single-word last lines ("kerbing.", "clearance.") from wrapping would also help. Do not reduce type below the minimum.
3. **Page 5 — separate Hannah Whitfield's last line from the footer.** The footer rule touches the bottoms of the letters in "alignment) · BYDA Utility Clearance Coordinator". Reduce the content by at least one or two lines, for example by removing the leading middle dots and combining each person's role and experience, or slightly reducing other spacing, to leave a clear gap above the rule.
4. **Page 6 — repair the footer.** It reads "(fictional)Prepared by Anaxa" with no space or separator, and extends to x = 577.9 pt, 28 pt past the 549.8 pt right margin and only about 6 mm from the page edge. Shorten the left-hand footer (the ACN and ABN can remain in the contact area or the duplicates can be dropped) while retaining the fictional notice, and restore a clear gap before "Prepared by Anaxa".
5. **Page 4 — realign the running header.** The right-hand "Mardella Civil & Earthworks" ends at x = 559.9 pt, 10 pt beyond the content margin. Shorten the left-hand header "03 · Track Record — Industrial Pavements & Ledger" or allow the header to fit within the 45.4–549.8 pt grid.

After these fixes, regenerate the PDF, all page and phone renders, and both copies of the master archive, then submit for a further independent review.

## Pre-publication conditions

- Round-1 item 16: make `https://anaxabids.com.au/live/mardella-civil` resolve (currently HTTP 404), confirm the living page is labelled fictional and contains the same facts and Hannah Whitfield's name, and test the actual hosted QR code and live link before publishing.
- Complete the final cross-portfolio sameness check after Banded Ridge and Vernier are finished. Publish only the approved, accurately labelled demonstration.

## Optional notes

- Fix remaining awkward breaks: page 3, "Jan – Jul / 2026" and "non- / conformances."; page 4, Mundijong "Aug 2025 – Mar / 2026", Kwinana "May – / Oct 2026" and the heading "Heavy- / Duty"; page 2, "sub- / base" and the single-word sidebar lines "Rockingham." and "packages."; page 5, the intro ending in "logs." and the plant table total "pre- / start"; page 6, "lost- / time injuries" in the lead safety statement.
- Bring the page 3 and 4 case narratives up to 10 pt by trimming copy when space allows. Page 3 has a noticeable gap between the Byford heading and its text that could be closed.
- Remove the leading "·" from each of the four experience lines on page 5.
- Rewrite "Handed over 9 calendar days early ahead of the contracted practical completion date." as "Handed over 9 calendar days before the contracted practical completion date."
- The cover proof points are three modest groups separated by vertical hairlines. This is within the permitted three key proof points, but one continuous line would move it further from a metrics layout.
- The improvements copy says the rebuilt ledger proves Mardella can work "without rework or title-delay risk"; soften this absolute wording to refer to the results recorded on these four packages.
- Update `photos/CREDITS.md`, which still places `depot-fleet.jpg` on page 4 and does not list the derived `depot-fleet-band.jpg`. The master relies on Newsreader and IBM Plex Sans being installed; bundling the fonts or noting this in the README would make the editable master more portable.
