# Revision 1 Log — Banded Ridge Mining Services (v2 → v3)

Response to `review-1.md` (v2 scored 78/100 — FAIL). Every required and recommended fix has been addressed in the v3 "Pilbara Field Dossier" rebuild:

1. **Cross-portfolio sameness (CRITICAL — Review Item 1):**
   - **Cover:** Replaced the light-paper + serif + pipe-separated proof-line + bottom-right QR layout with a **full-bleed dark ironstone charcoal (`#16171A`) cover** featuring a real Western Australian open-pit photograph (`cover-wa-openpit.jpg`, Wikimedia Commons CC BY-SA 4.0), large condensed industrial sans display type, **one plain proof sentence** (no stat bar), and a discreet **bottom-left** QR.
   - **Typography:** Replaced `Source Serif Pro` + `Source Sans Pro` with **`Barlow Condensed`** (Bold/ExtraBold display) + **`Barlow`** (10–10.5pt body) + **`DM Mono`** (tabular figures/codes ≥8.2pt). Zero transitional serif and zero overlap with Mardella (`Newsreader` + `IBM Plex Sans`) or Vernier (`Space Grotesk` + `IBM Plex Sans`).
   - **Grid & Chrome:** Dropped the thin top running header, letterspaced accent eyebrows, and hairline ledgers. Introduced an **asymmetric 44mm left margin rail** (large condensed folio number, field notes, documentary captions) paired with **dark-headed tonal-striped schedules**.
   - **Page Rhythm:** Six distinct page compositions, including a **predominantly photographic fleet plate** on Page 3.
2. **Page 3 capability copy <9.5pt (Review Item 2):** Raised all four direct operational scope descriptions to **10.0pt** (`Barlow`).
3. **Page 2 mobilisation steps 8.8pt & 4 equal columns (Review Item 3):** Rebuilt as a **vertical 4-stage route sequence** linked by a continuous oxide line, with all step descriptions at **10.0pt**.
4. **Page 4 outcome bullets 9.3pt & repeated em-dash lists (Review Item 4):** Raised all case-study scope and outcome text to **10.0pt** and gave each project a distinct layout: BR-CS-01 prose outcomes + right photo; BR-CS-02 left photo + numbered milestones (1, 2, 3); BR-CS-03 full-width charcoal-ruled field log with plain-sentence verified delivery. Zero dash lists.
5. **Page 5 personnel bios 8.4pt (Review Item 5):** Raised all four leadership bios to **10.0pt** and ticket lines to **8.3pt**.
6. **Captions, footers & table headers <8pt (Review Item 6):** Raised every caption, footer, table header, fictional notice, and logo subline ("MINING SERVICES") to **≥8.20pt**. PyMuPDF confirms **0 spans under 8.0pt** across all 6 pages.
7. **Page 1 empty lower band (Review Item 7):** Replaced with the taller full-bleed dark ironstone cover composition (184mm hero photo grading into `#16171A` charcoal) — balanced from top to bottom with no empty band.
8. **Page 6 empty band, 3-column close & live URL margin (Review Item 8):** Replaced the 3-column close with an **asymmetrical 2-part dark ironstone Tender Desk bar** (left: contact + yards; right: 23mm padded QR + wrapped live URL well inside the 16mm right margin). Zero empty band.
9. **Page 2 pull quote attribution (Review Item 9):** Rewritten as a direct spoken quote in quotation marks clearly attributed to **Darren Kellett, Fleet & Maintenance Superintendent**.
10. **Page 2 shared "rarely… They… when…" opening (Review Item 10):** Replaced with a direct remote-logistics opening ("Three hundred kilometres from an OEM parts counter, a blown hydraulic hose or an uncertified relief operator halts production for days.").
11. **Page 3 "Four practical site scopes, backed by owned iron." headline & 2×2 grid (Review Item 11):** Removed the 2×2 numbered grid and slogan headline; replaced with **"Owned mine-spec plant and direct site scopes."** and a clean left-rail scope column beside the 28-unit plant schedule.
12. **MTI wording overlap with Mardella:** Changed Banded Ridge's 1 MTI description from "minor hand laceration" to **"minor forearm burn from a hot hydraulic fitting during a Wedgefield workshop hose changeout; treated with outpatient dressing and closed with cool-down hold-point and thermal sleeve corrective action"** consistently in PDF, master HTML, and `content.json`. Counts and rates unchanged (1 MTI, 0 LTI, 0 RWI, 3.38 TRIFR).
13. **Imagery (Review Item 13):** Removed the duplicate cover grader+water-cart image and the glossy `prestart-muster.jpg` stock photo. Added two real freely licensed WA mining photographs from Wikimedia Commons (`cover-wa-openpit.jpg` CC BY-SA 4.0 and `pilbara-ironstone-site.jpg` CC BY-SA 3.0), kept `hero-haul-road.jpg` exclusively on Page 4 BR-CS-01, labelled all images illustrative, recorded all sources/licences in `photos/CREDITS.md`, and verified zero real company logos.
14. **Editable master & build script:** Added relative-path `master/build.sh` and repackaged `master.zip`. Verified standalone extraction and rebuild from `/tmp/`.
15. **Live credentials URL (Review Item 12 — external dependency):** `https://anaxabids.com.au/live/banded-ridge-mining` still returns 404 until the website PR #3 is merged and deployed; noted as the remaining pre-publication gate.

## Round 2 finishing

Following the independent review in `review-2.md` (90/100, left unchanged), two finishing items were completed:

1. **Photo credits:** Added a two-line 8.2pt credit block in the existing gap above the Tender Desk panel on page 6. The cover photo credits Alexey V. Kurochkin (Wikimedia Commons, CC BY-SA 4.0; cropped and toned); the page 5 photo credits Geez-oz (Wikimedia Commons, CC BY-SA 3.0; cropped). Each Wikimedia Commons label links to its source file page, and each licence name links to the corresponding Creative Commons licence deed. All four links are clickable PDF annotations. No existing elements or facts were changed.
2. **Web-optimised PDF:** `after.pdf` was reduced from 6,411,389 bytes (6.41 MB) to 2,908,299 bytes (2.91 MB), a 54.6% reduction. The large page 1 and page 3 photographs were encoded as JPEG at quality 88 and 210 dpi, retaining their soft masks. The images were visually checked at 150 dpi and remain sharp. The optimised file is saved as `after.pdf`; optimisation now runs automatically through `master/build.sh` and `master/optimise_pdf.py` (requires PyMuPDF and Pillow).

Verification:
- All six 150 dpi A4 renders and six 900 px phone renders were regenerated. Pages 2, 4 and 5 are pixel-identical to the reviewed version; page 6 changed only in the added credits area; pages 1 and 3 changed only through image compression.
- PDF text remains selectable, and all 10 fonts remain embedded. The minimum text size is 8.2 pt on every page; no text is under 8 pt.
- QR codes on pages 1 and 6 decode to `https://anaxabids.com.au/live/banded-ridge-mining` from the PDF and both sets of PNG renders (the phone cover was decoded from a cropped QR area). The live destination remains subject to the previously noted website deployment.
- All existing links are unchanged, and there are no `file:///` links.
- `master.zip` was rebuilt and tested from a separate extraction, which successfully reproduced the optimised PDF.
