# Anaxa

One-page site for Anaxa (`anaxabids.com.au`) — fixed-price capability statements and tender-readiness support for WA subcontractors.

## Local development

```bash
npm install
npm run dev
```

Assessment requests and Capability Readiness Check submissions are stored in Postgres when `DATABASE_URL` is set. Locally, PGlite keeps them in `.pglite/`.

## Sales journey

- `/` — shortlist-focused homepage
- `/readiness-check` — free 3-minute Capability Readiness Check
- `/portfolio` and `/portfolio/[slug]` — unlisted provisional fictional deliverables
- `/live/[slug]` — living credentials pages; QR codes on the PDFs point here
- `/live/redbank-civil` — earlier fictional specimen, kept at the same URL for older printed QR codes, not linked from the site, and noindex

Replace a portfolio by dropping new files into `public/portfolios/<slug>/` (`before.pdf`, `after.pdf`, `master.zip`, `pages/*.png`, optional `photos/` and `brand/`). The loader discovers page images from that folder, so renamed pages do not need a code change. Update `src/content/portfolios/<slug>/content.json` only when the facts change.

## Specimen files

- `public/Redbank-Civil-Before.pdf`
- `public/Redbank-Civil-After.pdf`
- `public/before-1.png`
- `public/after-1.png`
