# Gold Savings & Management Platform

Full-stack gold savings platform for an Indian jewellery business: public website, customer portal, admin portal.
**Status: Milestone 1 (foundation).** Public website + backend skeleton + full database schema. Authentication,
payments and the portals are intentionally not enabled yet.

## Architecture

```
Browser ── React SPA (Vite, Tailwind v4, React Router)  ← served by Workers Static Assets
   │
   └── /api/*  ── Cloudflare Worker (TypeScript, REST)
                    ├─ D1  (SQLite)   system of record; integrity rules enforced by constraints + triggers
                    ├─ R2  (STORAGE)  PRIVATE bucket: photos, receipts; signed short-lived URLs only
                    ├─ KV  (CACHE)    rate-limit counters / short caches. Never a source of truth for money
                    ├─ Queue          notification jobs → consumer in the same Worker
                    └─ Secrets        Turnstile, SMS, Razorpay, session/OTP HMAC (never in the repo)
```

One Worker serves both the SPA and the API (the official Cloudflare Vite plugin architecture). Only `/api/*`
invokes Worker code; everything else is static assets with SPA fallback.

**Environments** (`wrangler.jsonc`): top level = local dev (simulated resources); `staging` and `production` each
declare their own D1, R2, KV and queue, so they cannot share data by accident.

**Financial integrity** (see header of `migrations/0001_initial_schema.sql`): integer paise and micrograms only;
append-only ledger; gold credit only for a SUCCESSFUL payment, once, at an APPROVED rate whose snapshot matches;
no negative balance; published scheme versions and approved rates immutable; maker-checker on offline payments,
redemptions and rates. Balances are derived (`v_gold_balances`), never stored. `tests/migration_check.py` proves these rules.

### Business decisions still needed (flagged, not assumed)
1. **Rounding rule.** Proposed: floor to 1 microgram, enforced by a `CHECK` on `gold_ledger`. Confirm or change (needs a migration).
2. **Making charges, GST, 22K/24K conversion** on redemption: no rule is coded; follow approved business/legal rules.
3. **Rate approval:** schema forces proposer ≠ approver. If a one-person business needs OWNER self-approval, that is a deliberate change.
4. **Regulatory review** of the scheme structure (deposit-like schemes can attract Indian regulation) before launch. This is not legal advice.

## Local development

Requires Node 22+.

```bash
npm install
cp .dev.vars.example .dev.vars        # local-only secrets (git-ignored)
npm run db:migrate:local              # creates the local D1 database
npm run dev                           # http://localhost:5173
```

Other commands: `npm run typecheck`, `npm test`, `python3 tests/migration_check.py`, `npm run build`.
Check the API: `curl http://localhost:5173/api/health`.

## Cloudflare setup (once per environment; not yet done)

```bash
npx wrangler login
# Staging (repeat with "production")
npx wrangler d1 create gold-savings-staging
npx wrangler r2 bucket create gold-savings-staging-private
npx wrangler kv namespace create CACHE --env staging
npx wrangler queues create gold-notifications-staging
npx wrangler queues create gold-notifications-staging-dlq
```
1. Paste the returned D1 id and KV id into `wrangler.jsonc` (`REPLACE_WITH_*`), and set the real hostnames.
2. Create a **Turnstile** widget per environment (dashboard → Turnstile); set `TURNSTILE_SITE_KEY` in `wrangler.jsonc`.
3. Secrets: `npx wrangler secret put TURNSTILE_SECRET_KEY --env staging` (also `SESSION_SECRET`, `OTP_HMAC_SECRET`,
   `SMS_PROVIDER_API_KEY`, and later `RAZORPAY_*`, `WHATSAPP_API_TOKEN`).
4. Migrate and deploy: `npm run db:migrate:staging && npm run deploy:staging`.
5. Keep the R2 bucket private (no public access, no custom public domain). Enable D1 Time Travel; document restore steps before go-live.

Production: same, with `--env production`, only after staging sign-off. Connect the GitHub repo to Workers Builds or
add a deploy workflow with a `CLOUDFLARE_API_TOKEN` repository secret.

## Git

```bash
git init -b main && git add . && git commit -m "Milestone 1: foundation"
git remote add origin <your-repo-url> && git push -u origin main
```
Suggested branches: `main` (production), `develop` (staging), feature branches via PR; CI is in `.github/workflows/ci.yml`.

## Project layout

```
src/            React app (components/, pages/, config/site.ts, data/, lib/)
worker/         Cloudflare Worker (index.ts, api/router.ts, lib/http.ts, types.ts)
migrations/     D1 migrations (0001_initial_schema.sql)
tests/          Schema integrity tests
docs/API.md     Endpoint documentation
public/         favicon, robots.txt, _headers (CSP + security headers)
```

## Editing business content
All placeholders are in `src/config/site.ts`, `src/data/*.ts` and the page copy, shown with a dashed underline in
`[square brackets]`. Replace before launch; nothing about company history or credentials has been invented.

## Roadmap
M2 auth + RBAC · M3 schemes + rates · M4 dashboards + profile · M5 payments + gold engine + ledger ·
M6 redemption, receipts, notifications, reports · M7 security/reconciliation testing + go-live.

## Local customer login demo (development only)

The local Wrangler/Vite development configuration uses `AUTH_PROVIDER=mock`. This mode is hard-gated to `ENVIRONMENT=development`; the Worker refuses to start API requests with the mock provider in staging or production.

1. Apply the local D1 migration: `npm run db:migrate:local`.
2. Seed the disposable demo customer: `npx wrangler d1 execute gold-savings-dev --local --file=scripts/seed-dev-customer.sql`.
3. Start the app using the repository's local development command.
4. Request an OTP for `+919999999999` using `POST /api/auth/otp/request`.
5. Verify the returned challenge using OTP `123456` at `POST /api/auth/otp/verify`.
6. Check the session using `GET /api/auth/me`; logout with `POST /api/auth/logout` and the returned CSRF token.

The mock OTP is fixed and intentionally visible only in development responses. The local-only seed creates a fictional customer with no real personal data. Never run this seed against staging or production. Mock authentication bypasses Turnstile and MSG91 only in local development. No real SMS is sent, and this mode is not suitable for customer acceptance testing or public hosting.
