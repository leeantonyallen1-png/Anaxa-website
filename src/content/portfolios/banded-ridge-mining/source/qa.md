# QA & Verification Report — Banded Ridge Mining Services (Mining Portfolio)
**Date:** 31 Dec 2026 (AWST)  
**Portfolio Key:** `mining` | **Slug:** `banded-ridge-mining`  
**Company:** Banded Ridge Mining Services Pty Ltd (`ABN 00 000 000 002 (fictional)`)

---

## 1. Business Name Uniqueness Check
- Searched Australian business / ABN records via web search for `"Banded Ridge Mining Services"` and `"Banded Ridge" Australia ABN OR "Pty Ltd" OR mining`.
- Result: **PASS** — Zero real Australian businesses or ABNs use the name *Banded Ridge Mining Services*. (Candidate *Breakaway Mining Services* was rejected after finding a real ASIC entity.)

## 2. Page-by-Page Visual Inspection (All 9 Rendered PNGs Opened & Verified)
All pages rendered at `1612 × 2281` px (A4 portrait @ 195 DPI) via `pdftoppm` from headless Chromium PDF exports and visually inspected:

| File | Page | Visual Check Result |
|---|---|---|
| `pages/before-p1.png` | Before P1 | **PASS** — Believable Word-style blue header, generic "About Us" prose, uncropped fleet inset photo, clear fictional notice in header & footer. |
| `pages/before-p2.png` | Before P2 | **PASS** — Plain bulleted services, basic 2-column equipment table without quantities/specs, vague safety prose without TRIFR/hours or insurance amounts. |
| `pages/before-p3.png` | Before P3 | **PASS** — Three vague undated project summaries (matching the same 3 projects as After), generic "Our People", plain contact block, clean 3-page pagination. |
| `pages/after-p1.png` | After P1 | **PASS** — High-contrast Pilbara dawn haul-road hero, bespoke Banded Ridge SVG logo, 4 chamfered KPI tiles, 4 service scope cards, full insurance strip with `DD MMM YYYY` expiries & status badges, scannable QR code + clickable live URL. |
| `pages/after-p2.png` | After P2 | **PASS** — 4-quadrant operational specs, 14-day remote mobilisation sequence, 24-month WHS (Mines) Regs 2022 safety table with honest 296,000 hrs & 1 closed workshop MTI, pre-start muster site photo strip. |
| `pages/after-p3.png` | After P3 | **PASS** — 28-unit owned fleet register table (exact sum = 28), WA mine-spec fit-out checklist, regional Hedland/Kalgoorlie uptime panel, articulated dump truck site photo. |
| `pages/after-p4.png` | After P4 | **PASS** — 4 named leadership profiles with mining tickets, 64-person workforce composition table (sum = 64), verified ticket & statutory competency matrix (6 Schedule 26 supervisors, 44 RII VoCs, 64/64 PEMs), HD fitter workshop photo. |
| `pages/after-p5.png` | After P5 | **PASS** — ROM pad banner + 3 structured remote-site case studies totalling `$11.45M` and `160,080` project hours, generic client descriptors only, aligned metadata bars and measurable operational outcomes. |
| `pages/after-p6.png` | After P6 | **PASS** — Complete 8-item compliance evidence register with exact `DD MMM YYYY` expiries & status badges, Swiss-grid aligned Tender Desk contact block, back-page QR repeat, fictional disclosure & subtle Anaxa credit with SVG mark. |

*Visual polish pass applied after initial render:* fixed single-line bottom footer wrapping, widened Page 1 QR column so live URL sits on one line, added `white-space: nowrap` on section tags and expiry dates, and switched Page 6 contact rows to CSS grid alignment.

## 3. QR Code Decode Test (jsQR on Rendered PDF PNGs)
| Source Image | Decoded Payload | Result |
|---|---|---|
| `master/qr-live.png` | `https://anaxabids.com.au/live/banded-ridge-mining` | **PASS** |
| `pages/after-p1.png` (cropped Page 1 QR) | `https://anaxabids.com.au/live/banded-ridge-mining` | **PASS** |
| `pages/after-p6.png` (cropped Page 6 QR) | `https://anaxabids.com.au/live/banded-ridge-mining` | **PASS** |

## 4. PDF Hyperlink & `file:///` Hygiene Check
- `before.pdf` `/URI` annotations: `[]` | `file:///` leaks: `0` (**PASS**)
- `after.pdf` `/URI` annotations:
  - `https://anaxabids.com.au/live/banded-ridge-mining`
  - `https://anaxabids.com.au/`
  - `mailto:tenders@bandedridgemining.example.au`
- `after.pdf` `file:///` leaks: `0` (**PASS**)

## 5. Cross-Document Consistency Reconciliation
| Metric | `content.json` | `before.pdf` | `after.pdf` | Status |
|---|---|---|---|---|
| Company Name | Banded Ridge Mining Services Pty Ltd | Banded Ridge Mining Services Pty Ltd | Banded Ridge Mining Services Pty Ltd | **MATCH** |
| ABN | `ABN 00 000 000 002 (fictional)` | `ABN 00 000 000 002 (fictional)` | `ABN 00 000 000 002 (fictional)` | **MATCH** |
| Workforce Total | `64` (38+9+6+5+4+2) | `64` (38+9+6+11) | `64` (38+9+6+5+4+2) | **MATCH** |
| Owned Fleet Total | `28` (4+6+5+4+3+6) | `28`, 6 categories listed | `28` (4+6+5+4+3+6) | **MATCH** |
| Safety (24-Mo Rolling) | `296,000` hrs, `0` LTI, `1` MTI, `3.38` TRIFR | Vague claim only | `296,000` hrs, `0` LTI, `1` MTI, `3.38` TRIFR | **MATCH** |
| Projects Total Value | `$11.45M` ($4.85M + $3.90M + $2.70M) | Same 3 projects, no values | `$11.45M` ($4.85M + $3.90M + $2.70M) | **MATCH** |
| Project Hours | `160,080` (75,600 + 60,480 + 24,000) | Omitted in Before | `160,080` (75,600 + 60,480 + 24,000) | **MATCH** |
| Insurances & Expiries | PL $20M (30 Sep 2027), WC Statutory (WA) (30 Jun 2027), Plant $15M (30 Sep 2027), PI $5M (30 Sep 2027) | WC Statutory (WA); certificates on request | Exact match on Page 1 & Page 6 | **MATCH** |
| Verified As At | `31 Dec 2026` | N/A | `31 Dec 2026` | **MATCH** |

### Consistency revision — 31 Dec 2026
The earlier reconciliation checked only some column totals and missed inconsistent descriptions and implausible hours. Both PDFs were re-rendered after this revision and all 9 changed page PNGs were opened and inspected. QR codes and PDF links were re-tested.

| Check | Reconciled result |
|---|---|
| Supervisors | 6 WA Schedule 26 Statutory Supervisors everywhere. The 44 plant VoC holders = 38 operators + 6 supervisors. |
| Fleet availability | 94.2% = all 28 owned units, 01 Jan 2026 – 31 Dec 2026. 96.1% = only the 7 machines on BR-CS-01, 01 Feb 2025 – 31 Oct 2026. |
| Project durations | BR-CS-01 Feb 2025–Oct 2026 = 21 months; BR-CS-02 Jul 2024–Jun 2026 = 24 months; BR-CS-03 Nov 2025–Oct 2026 = 12 months. |
| Project hours | Previously impossible for the assigned crews. Now 75,600 (18 crew × 21 months × 200 h), 60,480 (14 × 24 × 180 h), 24,000 (10 × 12 × 200 h) = 160,080. |
| Company hours | 2025: 144,000; 2026: 152,000; total 296,000. Case studies contribute 144,960 in 2025–2026 plus 15,120 in Jul–Dec 2024. Other company hours = 151,040. |
| TRIFR per million hours | 2025: 1 / 144,000 = 6.94; 2026: 0; combined: 1 / 296,000 = 3.38. |
| Concurrent deployment | Nov 2025–Jun 2026: 18 + 14 + 10 = 42 crew including relief. Plant: 3/4 graders, 6/6 ADTs, 5/5 water carts, 2/4 loaders, 2/3 excavators; 1/2 field service trucks. |
| Project values | $4.85M + $3.90M + $2.70M = $11.45M; unchanged. |

## 6. Golden Rule, Fictional Labelling & Compliance Audit
- **Golden Rule ("If you can swap the company name and it still works, it fails"):** **PASS** — Document is anchored to Wedgefield (Port Hedland) & West Kalgoorlie yards, specific 28-unit CAT/Volvo mine-spec fleet, 6 WA Schedule 26 Statutory Supervisors, 14-day remote mobilisation protocol, specific Pilbara/Goldfields case studies (68 km haul road <2% crossfall, 1.42M t ROM rehandle, 1,800 m RFDS airstrip), and disclosed Aug 2025 Wedgefield workshop MTI.
- **Fictional Labelling:** **PASS** — Every page of `before.pdf` and `after.pdf`, plus `content.json`, `improvements.md`, and `master/README.md`, carries `Fictional illustrative deliverable — no real client data`.
- **Forbidden Terms Scan:** **PASS (0 hits)** across all text/HTML/JSON files for `Lee Allen`, `Atlas Copco`, `Redbank`, `Saltbush`, real miner names (`BHP`, `Rio Tinto`, `Fortescue`, `FMG`, `Roy Hill`, `Northern Star`, `Newmont`), Anaxa pricing (`$1,500`, `$1,750`, `$750`, `$79/mo`), and `file:///`.
- **No testimonials, tender wins, client endorsements, or genuine certifications claimed:** **PASS**.

## 7. Open Issues
- None. Live web route `https://anaxabids.com.au/live/banded-ridge-mining` will resolve once the website portfolio integration deploys `content.json`.
