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
- `/portfolio` and `/portfolio/[slug]` — fictional before-and-after deliverables
- `/live/[slug]` — living credentials pages branded from `src/content/portfolios/<slug>/content.json`
- `/live/redbank-civil` — earlier fictional specimen, URL unchanged

Drop a new portfolio by adding `src/content/portfolios/<slug>/content.json` plus assets in `public/portfolios/<slug>/` (`before.pdf`, `after.pdf`, `master.zip`, `pages/*.png`).

## Specimen files

- `public/Redbank-Civil-Before.pdf`
- `public/Redbank-Civil-After.pdf`
- `public/before-1.png`
- `public/after-1.png`
