# Independent Design & Evidence Review 3: Vernier Mechanical & Shutdowns v2

> Fictional illustrative deliverable — no real client data.

- **Reviewer:** independent (did not build this document)
- **Reviewed:** 31 Dec 2026, AWST
- **File:** `/workspace/anaxa-portfolios/v2/shutdown/after.pdf`, SHA-256 `1670b23c32376c3285418dd61a690a3b2b0ba387bfd26cdb52837880d9e973da`
- **Method:** rendered and viewed all six pages at 150 dpi, the phone renders and both new photographs; measured PDF geometry and effective type sizes; compared the text with round 2 and v1; rebuilt the unzipped master in a temporary folder.

## Verdict

**Total: 91 / 100. PASS.** All five round-2 fixes are resolved. No unresolved evidence, privacy or critical design failures.

| Category | Max | Round 2 | Round 3 | Justification |
|---|---:|---:|---:|---|
| Creative distinctiveness & brand fit | 20 | 18 | 18 | White/navy engineering identity remains intact. The blue vertical cover photograph keeps Vernier distinct from the other two portfolios. |
| Editorial layout & typography | 20 | 17 | 18 | Page 2 footer clearance and the cover positioning line are fixed. No overlaps or margin breaches. Minor widows and the dense page 5 register remain. |
| Imagery | 10 | 6 | 8 | Cover and page 2 now use sharp, credible real photographs with accurate captions and credits. Pages 4 and 5 retain earlier AI-generated images, both labelled illustrative. |
| Copy quality & specificity | 15 | 13 | 13 | Specific, procurement-focused case studies. "Four core mechanical disciplines" and "Honest safety denominators." remain weaker headings. |
| Evidence accuracy & consistency | 20 | 18 | 20 | All quotations are verbatim and correctly attributed. The cover separates the two figures. No fact regressions. |
| Procurement usability | 10 | 9 | 9 | Safety denominators, insurance, projects, people, tooling, contacts and QR codes remain easy to find. |
| Technical | 5 | 5 | 5 | QR codes, links, embedded fonts and portable master verified. |
| **Total** | **100** | **86** | **91** | **PASS** |

## Round-2 fixes

| # | Fix | Status |
|---|---|---|
| 1 | Incorrect quotations | **Resolved** |
| 2 | Ambiguous cover hours | **Resolved** |
| 3 | Low-resolution cover image | **Resolved** |
| 4 | Page 2 flange image | **Resolved** |
| 5 | Page 2 footer clearance | **Resolved** |
| 6 | Publish and retest live credentials page | **Still required before publication** |

### Quotations

`improvements.md` and `content.json` each contain 12 quotation instances. All are verbatim in the `pdftotext -layout` output of `before.pdf` (ignoring line wraps) and are attributed to the correct page:

- **Page 1:** 'planned and unplanned plant outages'; 'Experienced shutdown crews available for planned and unplanned plant outages across WA'; 'Our experienced team of tradespeople'.
- **Page 2:** 'Our team has successfully completed numerous mechanical maintenance and shutdown scopes for major industrial operators across WA'; 'a core team of qualified mechanical fitters, boilermakers, riggers and supervisors'; 'We maintain our own workshop in Henderson and a range of mechanical maintenance tools, welding equipment, torque tooling and rigging gear'.
- **Page 3:** '0 LTIs' (twice in each file); 'fully insured'; 'We maintain an excellent safety record with 0 LTIs'; 'Vernier Mechanical & Shutdowns Pty Ltd is fully insured for industrial maintenance and shutdown operations in Western Australia'; 'We operate an internal HSEQ management system aligned with Australian industry standards'.

### Cover wording

"Four showcased WA shutdowns worth $4.16M. Company-wide safety record for FY24–FY26: 0 LTI in 326,500 exposure hours. Workforce: 38 core trades, scaling to 95+ personnel at peak."

Three separate sentences now distinguish the showcased projects, the company-wide safety record and the workforce.

### Photographs and licensing

- **Cover, Robert So / Pexels:** 926 × 3200 px over 86 × 297 mm, **274 ppi**. A real photograph of steel process-plant structures, pipes and platforms against a blue sky. No AI appearance, company logos or identifiable branded site. The caption "Illustrative industrial photography" is accurate, though slightly low in contrast.
- **Page 2, Budakim / Wikimedia Commons:** 1330 × 475 px over 112 × 40 mm, **301 ppi**. A real photograph of rusted bolted flanges with numbered tightening strips. No AI appearance, company logos or identifiable branded site; the small red tag is a Turkish inspection tag. The caption "Bolted flanges on an industrial pipe spool, with numbered bolt-tightening markers. Illustrative photography." matches the image.
- The Pexels and Wikimedia Commons source attributions were confirmed online; Wikimedia lists Budakim as the author under CC BY-SA 4.0.
- **Page 6 credit:** "Photography (illustrative): cover, Robert So / Pexels (Pexels License); page 2, Budakim / Wikimedia Commons, CC BY-SA 4.0. Both cropped." "Budakim / Wikimedia Commons" links to the Commons file `File:Flanş_Bağlantısı.jpg`, and "CC BY-SA 4.0" links to `https://creativecommons.org/licenses/by-sa/4.0/`. "Both cropped." records the modification. The Pexels source and licence links are also correct.

## Bounds, margins and type

All six pages are A4. Text on interior pages stays within x = 16.0–194.0 mm and starts at y = 13.7 mm. The page 4 photograph bleeds intentionally to the left edge. The cover caption sits within the full-bleed photo, about 5 mm above the bottom edge. No overlapping text and no text crossing rules.

| Page | Minimum effective size | Main running text | Gap from last content to footer rule |
|---|---:|---|---:|
| 1 | 7.995pt | 10.6pt | n/a |
| 2 | 7.995pt | 10.2pt introduction; 9.6pt discipline descriptions | **4.88 mm** (previously about 1.2 mm) |
| 3 | 7.995pt | 10.0pt | 8.24 mm |
| 4 | 7.995pt | 10.0pt | 4.0 mm to the track-record closing rule; 8.0 mm to the actual footer rule |
| 5 | 7.995pt | Directory and tables, 8.1–8.6pt | 3.86 mm |
| 6 | 7.995pt | 9.6pt safety summary; tables 8.5pt | 3.90 mm |

The 7.995pt measurement is Chrome's rounding of 8pt. Main narrative is 10–11pt. Footer rules are at 281 mm on all interior pages.

## Evidence

The only PDF text changes since round 2 are the cover proof wording, the page 2 caption and the new page 6 photo credit. Factual fields in `content.json` remain consistent with v1.

Projects $1.42M + $980K + $1.15M + $610K = $4.16M; 326,500 hours; 0 LTI, 1 MTI and 1 RWI; TRIFR 10.37 / 9.21 / 0.00 / 6.13 cumulative; 38 core + 62 casual, 95+ at peak; phone (08) 5550 0301. Insurance: public liability $20,000,000, contract works $10,000,000 and plant $4,500,000, all to 30 Sep 2027; statutory WA workers' compensation to 30 Jun 2027. All six pages carry the fictional label.

## Technical

- Both QR codes decode to `https://anaxabids.com.au/live/vernier-mechanical` at 150 and 300 dpi. Full-page 390 px phone renders still do not decode, as in the previous round; the live credential links are clickable.
- No `file:///` links. All fonts are embedded.
- `master/master.zip` matches the current source. A rebuild from the extracted archive in a separate temporary folder produced six pixel-identical pages, with identical text and links. Supplied page renders match the current PDF.

## Cross-portfolio sameness

**PASS.** `compare-covers.png` and `compare-all.png` were regenerated from the current pages. Mardella uses a warm editorial cover with a horizontal earthworks photograph; Banded Ridge uses a dark cover with condensed white type over an open pit; Vernier uses a white/navy vertical split with a blue industrial photograph. Interiors are unchanged and remain distinct.

## Required fixes

None in the document.

**Before publication:** publish `https://anaxabids.com.au/live/vernier-mechanical`, which returns 404 until published, and retest both QR codes and the live links.

## Optional notes

- Fix remaining short widow lines, remove one of the two rules under the page 3 schedule, and improve the contrast of the cover caption.
- Rename "Four core mechanical disciplines" and "Honest safety denominators."
- Slightly shorten the page 5 and page 6 header titles, and widen the page 6 QR column so its URL fits on one line.
- Consider replacing the retained AI-generated images on pages 4 and 5 with real photographs.
