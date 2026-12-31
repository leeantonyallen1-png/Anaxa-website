# Self-Check — Banded Ridge Mining Services (v3 "Pilbara Field Dossier")

**Date:** 31 Dec 2026 (AWST)
**Note:** Self-verification by the builder only. An independent reviewer is the final quality gate (pass requires ≥90/100 and zero unresolved evidence, privacy, or critical design failures).

## 1. Programmatic Printed Font-Size Table (PyMuPDF `span.size × transform_scale`)

Standard: body/running text 10–11pt; nothing under 8pt anywhere (captions, footers, table headers, logo subline).

| Page | Minimum Printed Size | Smallest Element & Font | Spans < 8.0pt | Running Body Size |
|---|---:|---|---:|---:|
| 1 (Cover) | **8.20 pt** | `MINING SERVICES` (`Barlow-Medium`) & photo credit (`Barlow-Regular`) | 0 | 11.00 pt (proof sentence) |
| 2 (Mobilisation) | **8.20 pt** | Left-rail photo caption & footer (`Barlow-Regular` / `Barlow-Bold`) | 0 | 10.00 pt (prose & 4 route steps) |
| 3 (Fleet Plate) | **8.20 pt** | Plate caption & footer (`Barlow-Regular`) | 0 | 10.00 pt (4 scope descriptions) |
| 4 (Track Record) | **8.20 pt** | Photo captions & footer (`Barlow-Regular`) | 0 | 10.00 pt (all 3 case studies) |
| 5 (People & Safety) | **8.20 pt** | Rail caption & footer (`Barlow-Regular` / `Barlow-Bold`) | 0 | 10.00 pt (all 4 leadership bios) |
| 6 (Compliance) | **8.20 pt** | Wrapped live URL & footer (`DMMono-Regular` / `Barlow-Regular`) | 0 | 10.00 pt (tender desk contact) |

## 2. Technical Checks
- **Page count & trim:** 6 pages, exact A4 (`594.96 × 841.92 pts`).
- **Fonts:** All 10 font subsets (`BarlowCondensed-ExtraBold`, `BarlowCondensed-Bold`, `Barlow-Regular/Medium/SemiBold/Bold/Italic`, `DMMono-Regular/Medium`) embedded, subset, Unicode (`pdffonts` = `yes yes yes`).
- **Links:** Page 1: 2 clickable links to `https://anaxabids.com.au/live/banded-ridge-mining`. Page 6: `mailto:tenders@bandedridgemining.example.au`, 2 links to `https://anaxabids.com.au/live/banded-ridge-mining`, and `https://anaxabids.com.au/`. **Zero `file:///` links.**
- **QR Decode:**
  - `pages/after-1.png` (1240×1754, 150 dpi): decodes to `https://anaxabids.com.au/live/banded-ridge-mining`
  - `pages/after-6.png` (1240×1754, 150 dpi): decodes to `https://anaxabids.com.au/live/banded-ridge-mining`
  - `pages/phone-after-1.png` (900×1274, direct vector render): decodes to `https://anaxabids.com.au/live/banded-ridge-mining` (on bottom-left QR crop; dark cover background distracts OpenCV's full-frame detector)
  - `pages/phone-after-6.png` (900×1274, direct vector render): decodes to `https://anaxabids.com.au/live/banded-ridge-mining`
- **Editable master:** `master.zip` extracted to `/tmp/br-master-test/` and rebuilt via relative `./master/build.sh` to a byte-identical 6-page A4 PDF (6,411,389 bytes).
- **Live URL note:** `https://anaxabids.com.au/live/banded-ridge-mining` remains HTTP 404 until website PR #3 is merged and deployed; must return 200 before external publication.

## 3. Fact & Evidence Reconciliation (v1 → v3)
- Workforce: 64 = 38 + 9 + 6 + 5 + 4 + 2 (6 WA Schedule 26 statutory supervisors) — exact match.
- Owned plant: 28 = 4 + 6 + 5 + 4 + 3 + 6 — exact match.
- Availability: 94.2% fleet-wide (28 units, CY2026) vs 96.1% BR-CS-01 project (7 machines, Feb 2025 – Oct 2026) — exact labels preserved.
- Projects: $4.85M + $3.90M + $2.70M = $11.45M; 75,600 + 60,480 + 24,000 = 160,080 project hrs — exact match.
- Safety: 296,000 CY25–26 hrs (144,000 + 152,000; 144,960 case-study + 151,040 other; plus 15,120 BR-CS-02 hrs in Jul–Dec 2024 outside period), 0 LTI, 1 MTI (updated wording: minor forearm burn from hot hydraulic fitting during Wedgefield workshop hose changeout — distinct from Mardella), 0 RWI, 3.38 TRIFR (6.94 in 2025, 0.00 in 2026) — exact match.
- Insurances & Evidence Register: all 4 policies (including `Statutory (WA)` Workers' Comp) and all 8 evidence items, references, expiries, and Document-Reviewed / Client-Supplied statuses — exact match.
- Fictional labelling: present on all 6 pages; zero testimonials, tender wins, endorsements, or genuine certifications; zero real mining company names/logos.

## 4. Side-by-Side Comparison with Civil (Mardella) & Shutdown (Vernier)
Compared directly against `v2/civil/pages/after-*.png` and `v2/shutdown/pages/after-*.png`, Banded Ridge v3 now operates as a completely separate design system rather than a colour-swapped variant. Its **cover** is a full-bleed dark ironstone charcoal (`#16171A`) plate dominated by a real WA open-pit photograph with condensed display type, a single plain proof sentence (no hairline pipe-separated stat rule), and a **bottom-left** QR — contrasting sharply with Mardella's warm limestone paper/serif cover and Vernier's crisp white/navy top-band cover (both with pipe-separated proof rules and bottom-right QRs). Its **typography** uses `Barlow Condensed` + `Barlow` + `DM Mono` with zero serif and zero font overlap with Mardella (`Newsreader` + `IBM Plex Sans`) or Vernier (`Space Grotesk` + `IBM Plex Sans`). Its **interior grid** replaces the shared top hairline running header, letterspaced eyebrows, and hairline ledgers with an **asymmetric 44mm left margin rail** (large condensed folio index, field notes, documentary captions) and **dark-headed tonal-striped schedules**. Finally, its **page compositions** diverge throughout: a vertical four-stage mobilisation route on Page 2, a photo-dominant ADT fleet plate occupying the upper half of Page 3 (eliminating the shared 2×2 "Four…" capability grid), three structurally different case-study layouts on Page 4 (prose, numbered milestones, and charcoal-ruled field log), and an asymmetrical two-part dark Tender Desk bar on Page 6 instead of a three-column close.
