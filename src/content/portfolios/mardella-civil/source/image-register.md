# Image provenance register — Mardella Civil & Earthworks Pty Ltd (fictional demonstration)

Checked 31 Dec 2026 against `after.pdf` using PyMuPDF (`page.get_images()`), matching each embedded raster image to `photos/` by byte hash (MD5) and pixel comparison.

**Result:** 5 raster images are placed in `after.pdf`. All 5 are **AI-generated illustrations**. None is licensed stock. Logos and QR codes are vector (SVG), not raster images.

Evidence used:
- `photos/CREDITS.md` (previous version) stated all photographs were custom-generated for Anaxa on 31 Dec 2026.
- Embedded C2PA manifest in each source JPEG: `softwareAgent: Grok Imagine`, `digitalSourceType: trainedAlgorithmicMedia` (http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia). `depot-fleet-band.jpg` is a crop of `depot-fleet.jpg`, which carries that manifest.
- No EXIF author, copyright or source fields; no Unsplash, Pexels or Wikimedia claim anywhere for these images.

| Page | File | What it shows | Provenance | Modifications | In-PDF credit / label text |
|---|---|---|---|---|---|
| 1 (cover) | `photos/hero-subdivision.jpg` | 30 t excavator trimming a limestone road corridor and sandy batter | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Placed full-bleed, cropped by the cover frame | Cover footer: "Fictional illustrative deliverable — no real client data · Illustrative photography". Page 6 colophon: "Image credits: all photographs in this statement (pp. 1, 2, 3 and 5) are AI-generated illustrations created for this fictional demonstration; they do not depict real sites, people or equipment." |
| 2 | `photos/grader-roadbase.jpg` | Motor grader final-trimming compacted limestone roadbase | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Cropped to a full-width band | Caption: "3D GPS / UTS final-trim grading on crushed limestone sub-base — illustrative photography, no real client site." Plus page 6 colophon. |
| 3 | `photos/completed-streetscape.jpg` | Completed subdivision road, kerbs, gully pits and retaining walls | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Cropped to the case-study frame | Caption: "Completed residential road, kerbing and retaining walls — illustrative photography." Plus page 6 colophon. |
| 3 | `photos/stormwater-drainage.jpg` | DN600 RCP stormwater pipe and precast junction pit in a benched trench | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Cropped to the case-study frame | Caption ends "Illustrative photography." Plus page 6 colophon. |
| 5 | `photos/depot-fleet-band.jpg` (crop of `photos/depot-fleet.jpg`) | Depot hardstand with excavators, smooth-drum roller and tipper at golden hour | AI-generated illustration, created for Anaxa (source `depot-fleet.jpg` C2PA: Grok Imagine, trainedAlgorithmicMedia) | Vertical crop of `depot-fleet.jpg` (27.5%–66.5% of source height), placed as a full-width band | Caption: "Mardella depot hardstand and in-house diesel workshop, South Western Highway — illustrative photography." Plus page 6 colophon. |
| before 1 (cover) | `photos/hero-subdivision.jpg` | 30 t excavator trimming a limestone road corridor and sandy batter | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Also placed on the before-document cover | Same file as the after cover. |
| before 2 | `photos/grader-roadbase.jpg` | Motor grader final-trimming compacted limestone roadbase | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Also placed in `before.pdf` | Same file as after page 2. |

Not placed in `after.pdf`: `photos/depot-fleet.jpg` (source of the page 5 crop only).

Counts: licensed stock 0 · AI-generated 5 · other 0.
