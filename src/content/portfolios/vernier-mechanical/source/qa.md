# QA Report — Industrial Maintenance & Shutdown Specialist Demo Portfolio

**Company:** Vernier Mechanical & Shutdowns Pty Ltd (fictional)  
**Slug:** `vernier-mechanical`  
**Live Credentials URL:** `https://anaxabids.com.au/live/vernier-mechanical`  
**QA Date:** 31 Dec 2026 (AWST)  
**Overall Result:** **PASS — Agency-Grade Ready**

---

## 1. Visual Page-by-Page Check (All 8 Rendered PNGs Opened & Inspected)

All 8 pages were rendered at 194 DPI (`1604 × 2269 px`, A4 portrait) and visually inspected with `Read` after the final polish pass.

### `before.pdf` (3 pages — Intentionally Ordinary DIY Word/Canva Style)
- **`pages/before-1.png`:** Clean dated blue Word banner, generic "About Us" copy, bordered site photo, unquantified "Our Core Services" bullets, clear whitespace above footer, fictional notice in top-right header. **PASS.**
- **`pages/before-2.png`:** Generic industries list, vague 4-row project table (no values, windows, shift counts or QA outcomes), bordered workshop photo, brief unquantified "People & Equipment" paragraph sitting cleanly above footer (8 mm margin). **PASS.**
- **`pages/before-3.png`:** Boilerplate "Zero Harm / 0 LTIs" safety callout with no exposure hours, vague "fully insured — certificates on request" paragraph, generic "Why Choose Vernier?" bullets, fictional contact block. Believable, not a caricature. **PASS.**

### `after.pdf` (5 pages — Agency-Grade Engineered Turnaround Identity)
- **`pages/after-1.png`:** Crisp single-line dark top bar with fictional notice & Doc Ref `VMS-CAP-2026-R3`, custom vector Vernier caliper SVG logo, blueprint dot-grid metrics rail (`326,500 hrs`, `$4.16M`, `95+ Crew`), full-bleed cool-toned process-plant hero photo (`FIG 01`), Deep Blueprint Steel 10-Second Pre-Qual Band with all 4 policies + exact `DD MMM YYYY` expiries + `Document-Reviewed` badges, and crisp unclipped QR code + clickable URL. **PASS.**
- **`pages/after-2.png`:** Single-line running header with generous margins, 2×2 engineered capabilities grid (`CAP-01` to `CAP-04`), signature `T-12w → T+7d` Turnaround Readiness & Execution Gantt chart, and 2-column technical photography strip (`FIG 02` bolt torqueing + LOTO, `FIG 03` laser shaft alignment) with captions sitting cleanly above the footer. **PASS.**
- **`pages/after-3.png`:** 4-tile dark-steel KPI strip (`$4.16M`, `72–120 hr`, `0 Leaks`, `0 LTI`) and 4 horizontal reconciled shutdown case-study cards (`PRJ-01` to `PRJ-04`) with generic client descriptors and quantified schedule/QA/safety outcomes. **PASS.**
- **`pages/after-4.png`:** Workforce capacity bar chart (`38 Core Staff / 95+ Peak Mob + 62 VOC Casual Pool`) flush-aligned with Henderson workshop photo (`FIG 04`), 4 named fictional leaders with WA HRWL/P6/Permit/WHS tickets, 8-row owned calibrated tooling register, and high-risk competency checklist. **PASS.**
- **`pages/after-5.png`:** 3-Year HSE KPI tiles + full FY24–FY26 reconciliation table with explicit TRIFR formula, 7-row Fictional Evidence & Compliance Register (single-line reference codes, exact `DD MMM YYYY` expiries, `Document-Reviewed` / `Client-Supplied` badges, explicit non-ISO-certification disclosure), dark-steel contact & consent-based referees band with repeat scannable QR code, and subtle `Prepared by Anaxa` footer credit. **PASS.**

---

## 2. QR Code Decode & PDF Hyperlink Verification

- **QR Decode Method:** `zxing-cpp` run directly against full rendered PDF page PNGs (1604 × 2269 px):
  - `pages/after-1.png` → `[('QRCode', 'https://anaxabids.com.au/live/vernier-mechanical')]` (**PASS**)
  - `pages/after-5.png` → `[('QRCode', 'https://anaxabids.com.au/live/vernier-mechanical')]` (**PASS**)
- **PDF `/URI` Annotations (`pypdf`):**
  - `before.pdf`: `[]` (0 links, 0 `file:///`)
  - `after.pdf`:
    - Page 1: `https://anaxabids.com.au/live/vernier-mechanical`
    - Page 5: `https://anaxabids.com.au/live/vernier-mechanical` (contact portal + QR card) and `https://anaxabids.com.au/` (Anaxa credit)
  - **`file:///` links:** `0` (**PASS**)

---

## 3. Internal Consistency Reconciliation Table

| Metric / Field | `before.pdf` | `after.pdf` | `content.json` | Reconciled? |
|---|---|---|---|---|
| Company Name | Vernier Mechanical & Shutdowns Pty Ltd | Vernier Mechanical & Shutdowns Pty Ltd | Vernier Mechanical & Shutdowns Pty Ltd | **YES** |
| ABN (Fictional) | `00 000 000 003 (fictional)` | `00 000 000 003 (fictional)` | `ABN 00 000 000 003 (fictional)` | **YES** |
| Base Address | Unit 4, 18 Sparks Rd, Henderson WA 6166 | Unit 4, 18 Sparks Rd, Henderson WA 6166 | Unit 4, 18 Sparks Rd, Henderson WA 6166 | **YES** |
| Showcase Projects | 4 matching scopes (unquantified) | 4 projects: `$1.42M + $980K + $1.15M + $610K = $4.16M` | `1,420,000 + 980,000 + 1,150,000 + 610,000 = 4,160,000` | **YES** |
| Workforce | Core trades + casual pool (unquantified) | `38` core (`14+8+6+4+3+3=38`) + `62` pool / `95+` peak | `total: 38`, breakdown sum `38`, `casualPool: 62`, `peak: 95` | **YES** |
| Safety (FY24–FY26) | `0 LTIs` (no denominator) | `96,400 + 108,600 + 121,500 = 326,500 hrs`; `0 LTI, 1 MTI, 1 RWI`; TRIFR `6.13` | `hoursWorked: 326500`, `LTI: 0, MTI: 1, RWI: 1`, `TRIFR: 6.13` | **YES** |
| Insurances | "Fully insured" (no limits/dates) | PL `$20M` (30 Sep 2027), WC Statutory (30 Jun 2027), CW `$10M` (30 Sep 2027), Plant `$4.5M` (30 Sep 2027) | Exact match across `insurances[]` and `evidence[]` | **YES** |

---

## 4. Hard-Rule & Golden-Rule Checks

- **Not a real Australian business:** Verified via web search & ABN Lookup (`abr.business.gov.au`) — zero Australian businesses named "Vernier Mechanical" or "Vernier Shutdowns". **PASS.**
- **Fictional labelling:** `"Fictional illustrative deliverable — no real client data"` appears on every page of `before.pdf`, every page of `after.pdf`, `content.json`, `improvements.md`, and `master/README.md`. **PASS.**
- **No testimonials / tender wins / endorsements / fake certifications:** Zero testimonials, zero tender win claims, generic client descriptors only; HSEQ system explicitly states *"aligned to ISO 45001 / 9001 principles — not 3rd-party certified"*. **PASS.**
- **Forbidden content scan:** `0` hits for `Lee Allen`, `Atlas Copco`, `compressed air`, `compressor`, `marine`, `shipyard`, `Redbank`, `Saltbush`, `file:///`, `$1,500`, `$1,750`. **PASS.**
- **Golden Rule Check ("If you can swap the company name and it still works, it fails"):** Fails-safe — every page is anchored in Henderson WA `1,400 m²` workshop spool pre-fabrication, `T-12w → T+7d` shutdown readiness Gantt, AS 4041 / ASME PCC-1 bolting & hydrotest metrics, ±0.02 mm laser shaft alignment, named leaders with WA HRWL/P6/Permit credentials, and specific WA alumina/minerals/gas-utility/water outage windows. Swapping in a civil earthworks or generic trade business would break every table, photo and metric. **PASS.**
