# Vernier Mechanical & Shutdowns (v2) — Builder Self-Check

**Date:** 31 Dec 2026 (AWST), after revision 1  
**Deliverable:** `/workspace/anaxa-portfolios/v2/shutdown/after.pdf` (6 pages, A4 `594.96 × 841.92 pts`)  
**Status:** Fictional illustrative deliverable — no real client data  
**Review status:** Independent review 1 scored 86/100 and failed. This self-check does not replace the next independent review, and no pass score is claimed.

---

## 1. Verification after revision 1

- **Renders:** `pages/after-1..6.png` are A4 at 150 dpi (`1240 × 1754`). `pages/phone-after-1..6.png` are `390 × 552`. All six A4 pages and the phone renders were inspected. Page 5’s last tooling row clears the footer (row ends about 279 mm; footer starts about 284 mm). Page 4’s lower gap is closed by the taller pump photograph and the track-record line placed after case study 04.
- **Type size:** smallest span on every page is 7.99pt, which is CSS 8pt. Nothing prints below that. Body text is 10–10.6pt.
- **QR:** `pages/after-1.png` and `pages/after-6.png` decode to `https://anaxabids.com.au/live/vernier-mechanical`. The 390 px phone renders do not decode in OpenCV, as in the previous review. Cover QR box 20 mm; page 6 QR box 19 mm; neither has a border.
- **Links and fonts:** Space Grotesk and IBM Plex Sans are embedded. No `file:///` links.
- **Labels:** fictional notice on 6/6 pages. Photographs captioned as illustrative.
- **Facts:** unchanged from the source record. Projects `$1.42M + $980K + $1.15M + $610K = $4.16M`. `326,500` hours. `0 LTI, 1 MTI, 1 RWI`. TRIFR `10.37 / 9.21 / 0.00 / 6.13`. `38` core + `62` casual (`95+` peak). Phone `(08) 5550 0301`. Insurance amounts and expiries unchanged. Priya Subramanian retained.
- **Master:** `build_pdf.py` writes relative to its own folder. A copied bundle does not overwrite this deliverable. `master/master.zip` matches `master/` (excluding the zip) and `photos/`.
- **Unchanged files:** `before.pdf`, photos, `review-1.md`.

## 2. Known remaining points for the reviewer

1. `https://anaxabids.com.au/live/vernier-mechanical` returns HTTP 404 until the labelled living page is published.
2. The page 6 URL under the QR wraps onto two lines at 8pt.
3. The flange photograph still shows a pistol-grip tool; the caption no longer calls it a hydraulic torque wrench.
4. Page 5 is still the densest page, but the workshop scene is complete and the last table row clears the footer.

See `revision-1.md` for each fix and the minimum-size table.

## 3. Round 2 update

Independent review 2 scored 86/100. See the "Round 2 fixes" section of revision-1.md for the subsequent corrections and checks. This document is awaiting another independent review.
