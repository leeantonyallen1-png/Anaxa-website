# Image provenance register — Vernier Mechanical & Shutdowns Pty Ltd (fictional demonstration)

Checked 31 Dec 2026 against `after.pdf` using PyMuPDF (`page.get_images()`), matching each embedded raster image to `photos/` by byte hash (MD5) and pixel comparison.

**Result:** 4 raster images are placed in `after.pdf`: **2 licensed stock photographs** (Pexels, Wikimedia Commons) and **2 AI-generated illustrations**. Logos and QR codes are vector.

Evidence used:
- Pexels photo page (via web fetch and search result; direct curl got a 403 challenge page): "Metal Pipes and Reservoirs of a Factory", Robert So, licence "Free", 5831 × 4000. The Pexels original was downloaded and feature-matched (ORB 341 inliers) to the local cover crop.
- Wikimedia Commons API for author and licence, plus download and feature matching (ORB 1,186 inliers).
- Embedded C2PA manifests (`softwareAgent: Grok Imagine`, `digitalSourceType: trainedAlgorithmicMedia`) in the generated images.
- `photos/CREDITS.md` and `revision-1.md` round 2 notes.

| Page | File | What it shows | Provenance | Modifications | In-PDF credit / label text |
|---|---|---|---|---|---|
| 1 (cover) | `photos/cover-process-plant-pexels.jpg` | Steel process-plant structures, pipes and platforms against a blue sky | Licensed stock: Pexels, "Metal Pipes and Reservoirs of a Factory", photographer Robert So, Pexels License (free use and modification; attribution not required). Source: https://www.pexels.com/photo/metal-pipes-and-reservoirs-of-a-factory-18468459/ · Licence: https://www.pexels.com/license/ | Cropped to a vertical panel and resized from 5831 × 4000 to 926 × 3200 | Cover caption: "Illustrative industrial photography". Page 6 colophon: "Image credits: cover, Robert So / Pexels (Pexels License), cropped; …" (linked) |
| 2 | `photos/bolted-flanges-wikimedia.jpg` | Bolted flanges on an industrial pipe spool with numbered bolt-tightening markers | Licensed stock: Wikimedia Commons, "File:Flanş Bağlantısı.jpg", author Budakim, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Flan%C5%9F_Ba%C4%9Flant%C4%B1s%C4%B1.jpg · Licence: https://creativecommons.org/licenses/by-sa/4.0/ . Verified: Commons metadata lists Budakim, CC BY-SA 4.0. | Cropped to a wide strip; metadata removed. Cropped version remains CC BY-SA 4.0. | Caption: "…with numbered bolt-tightening markers. Illustrative photography." Page 6 colophon: "…page 2, Budakim / Wikimedia Commons, CC BY-SA 4.0, cropped." (linked) |
| 4 | `photos/pump-laser-alignment.jpg` | Technician using dual-axis laser alignment on a multistage pump | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Cropped from the left (`object-position: 0% 50%`) | Caption: "…multistage process pump train. Illustrative photography." Page 6 colophon: "Images on pp. 4 and 5 are AI-generated illustrations created for this fictional demonstration; they do not depict real sites, people or equipment." |
| 5 | `photos/workshop-pipe-spools.jpg` | Fabrication and overhaul bay with a pipe spool on roller stands | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Placed uncropped (4:3) | Caption: "Henderson fabrication and overhaul bay. Illustrative photography." Plus page 6 colophon AI statement. |
| before 1 (cover) | `photos/hero-plant-shutdown.jpg` | Two technicians in high-visibility vests reviewing a tablet beside process-plant pipework | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Placed on the before-document cover | Before cover caption: "Process plant mechanical maintenance and shutdown support in WA". |
| before 2 | `photos/workshop-pipe-spools.jpg` | Fabrication and overhaul bay with a pipe spool on roller stands | AI-generated illustration, created for Anaxa (C2PA: Grok Imagine, trainedAlgorithmicMedia) | Also placed in `before.pdf` | Same file as after page 5. |

Not placed in `after.pdf`: `hero-plant-shutdown.jpg` (used on the before cover) and `flange-torque-work.jpg` (AI-generated, replaced in round 2).

Counts: licensed stock 2 · AI-generated 3 · other 0.
