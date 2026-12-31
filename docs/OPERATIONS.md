# Anaxa operations — automated customer delivery

Anaxa (A.C.N. 699 029 591 PTY LTD, ABN 32 699 029 591) delivers fixed-price capability statements. Public founder: Vicky Allen. Pricing stays exactly as published: Founding Client Offer $995 AUD for the first 3 clients ($497.50 deposit + $497.50 balance), standard $1,250 thereafter ($625 deposit + $625 balance), optional Always-Current Pass $79/mo. No GST is charged. Payment details are issued after a place is reserved.

AI agents run the routine path. The owner handles exceptions. Target after quality is proven: under 60 minutes of human handling per routine order.

Never fabricate client information to fill gaps.

## Systems

| Surface | Who | Auth |
| --- | --- | --- |
| `/order` | Customer starts a direct enquiry | None |
| `/order/[token]` | Reserved customer portal (magic link, no password) | Unguessable token |
| `/ops` | Owner / operator dashboard | `ANAXA_OPS_PASSWORD` session cookie |
| `/api/ops/*` | External AI agent | `Authorization: Bearer $ANAXA_OPS_TOKEN` (ops cookie also accepted) |
| `/api/ops/metrics?days=7` | Agent or owner | Same as ops API |

Queued emails live in `outbound_messages`. Nothing is sent automatically. Sending stays an approved action.

## Journey and owners

| Step | Status | AI agent | Owner | SLA | Human minutes |
| --- | --- | --- | --- | --- | --- |
| 1. Enquiry | `enquiry` | Create from assessment form, readiness result (email link), or `/order` / ops | None unless the form failed | Same day | 0 |
| 2. Qualification | `qualified` / `declined` | Score sector, evidence, timeline, red flags. Queue a polite decline/redirect for low fit | Review queued decline before any send. Override score if the rules missed a real contractor | 1 business day | 5 |
| 3. Reservation | `awaiting_deposit` | Do not reserve. Payment details are issued after a place is reserved | Manually reserve FC-01, FC-02 or FC-03. After 3 founding orders, reserve on the standard flow | 1 business day after a yes | 3 |
| 4. Payment | `collecting_evidence` | If `STRIPE_SECRET_KEY` exists, verify the Stripe reference. Otherwise record the operator mark | Mark deposit/balance paid with the Stripe reference. No new Stripe products | Same day as payment | 2 |
| 5. Evidence collection | `collecting_evidence` | Portal checklist, save-as-you-go, uploads (PDF/JPG/PNG/DOCX, ≤10 MB) | Chase only if the customer is stuck | Clock starts when the pack is complete | 5 |
| 6. Reminders | queued drafts | Generate missing-item and deadline reminder drafts | Approve and send | Next business day | 3 |
| 7. Evidence checks | `evidence_checks` | Rules: missing evidence, expired/expiring docs (DD MMM YYYY, AWST), insurance mismatches, project date/value contradictions, safety stats without hours/period, unsupported superlatives, unusual requirements | Waive or escalate high issues that the customer cannot clear | Same day as pack submit | 8 |
| 8. Drafting and design | `drafting` / `design` | External drafting agent attaches PDF + master and writes `agent_notes` through the ops API | Spot-check founding drafts | 5–7 business days from complete inputs | 5 |
| 9. Fact confirmation | `awaiting_fact_confirmation` | Ask the customer to tick company, people, projects, insurances, licences, safety | None if all six are ticked | 2 business days | 2 |
| 10. Human quality review | `human_review` | Prepare the pack and checklist | Mandatory for FC-01–FC-03. Golden rule: if you can swap the company name and it still works, it fails. Configurable afterwards (`require_human_review_standard`) | 1 business day | 15 |
| 11. Customer review | `customer_review` | Queue draft-ready message | Handle extra revisions (1 included) | 3 business days | 4 |
| 12. Delivery | `delivered` | Hosting end = delivery + 12 months. Queue renewal reminder at 11 months. Record 1–5 rating | Confirm files and `/live/[slug]` | Same day as balance | 5 |

Routine human total: **57 minutes**. Remaining 3 minutes are buffer inside the 60-minute budget.

## Escalation — what counts as an exception

Escalate to the owner, do not keep the agent looping, when any of these is true:

- Fit decision is `review` or `declined`
- Customer asks to invent credentials, promise a tender win, or skip evidence
- Founding slot conflict or a request to show payment links before reservation
- Stripe verification fails or the paid amount does not match the price stored on that reservation. New founding reservations are $497.50 deposit / $497.50 balance. New standard reservations are $625 deposit / $625 balance. An order that already has an agreed stored price keeps that price.
- High-severity issue still open after one customer reminder
- Expired insurance or licence the customer wants published as current
- Unusual deadline inside 5 business days
- Human review fails the golden rule
- Second revision request
- Complaint, refund, or legal threat
- Any fact the pack does not support

## Agent API (Bearer token)

- `GET /api/ops/orders` — list orders and stages
- `GET /api/ops/orders/:id` — order, events, issues, checklist, messages
- `GET /api/ops/orders/:id/evidence` — evidence metadata and text
- `POST /api/ops/orders/:id/action` — `qualify`, `run_checks`, `advance`, `notes`, `issue`, `queue_message`, `minutes`, `mark_deposit`, `mark_balance`, `deliver`
- `POST /api/ops/orders/:id/drafts` — attach draft PDF or master
- `GET /api/ops/metrics?days=7`

Reservation stays a human action in `/ops` (or an explicit ops reserve call). Agents must not show payment links.

## Environment

- `DATABASE_URL` — Postgres (Railway). Locally PGlite is used when unset.
- `ANAXA_OPS_PASSWORD` — ops dashboard (min 8 characters)
- `ANAXA_OPS_TOKEN` — agent API (min 16 characters)
- `STRIPE_SECRET_KEY` — optional payment verification
- `ANAXA_PI_CONFIRMED` — must be exactly `true` before any payment link is shown. Defaults to off.
- `ANAXA_STRIPE_PROFILE_CONFIRMED` — must be exactly `true` before any payment link is shown. Defaults to off.
- `ANAXA_FOUNDING_DEPOSIT_LINK` — founding $497.50 deposit Payment Link. Server-side only.
- `ANAXA_FOUNDING_BALANCE_LINK` — founding $497.50 balance Payment Link. Server-side only.
- `ANAXA_STANDARD_DEPOSIT_LINK` — standard $625 deposit Payment Link. Server-side only.
- `ANAXA_STANDARD_BALANCE_LINK` — standard $625 balance Payment Link. Server-side only.

Payment links are never public. The deposit link appears only on the reserved customer's private `/order/<token>` page, and in `/ops` for copying, when a place has been reserved, `ANAXA_PI_CONFIRMED` is exactly `true`, and `ANAXA_STRIPE_PROFILE_CONFIRMED` is exactly `true`. The balance link appears only after final delivery approval. If the place is reserved and either launch flag is off, the order page says the place is held and that payment details will follow shortly. Ops lists unresolved launch controls. A reservation stores the agreed deposit and balance on the order. Later price changes do not re-price an order that already has a stored price. Founding slots are limited to FC-01, FC-02 and FC-03, and a fourth founding reservation is refused.

Migrations `006`+ run from `scripts/migrate.mjs` on start and from PGlite locally.

## Demo

```bash
ANAXA_OPS_PASSWORD=... ANAXA_OPS_TOKEN=... node scripts/seed-demo-order.mjs --base http://127.0.0.1:3000 --run
```

The seed company is marked **Fictional demo**.
