# Backend implementation plan

## Current foundation

- Cloudflare Worker API router and standard request error envelope.
- D1 schema with users, customer profiles, OTP challenges, sessions, scheme versions, payments, approved rates, append-only gold ledger, redemptions and audit records.
- Public read-only endpoints for published schemes and approved display rates.
- Local/staging/production bindings are separated in Wrangler configuration.

## Build sequence

### B1 — Local API and database verification
- Install dependencies with Node 22.
- Apply the initial D1 migration locally.
- Run migration integrity checks and worker type checks.
- Add deterministic fixtures for users, published schemes and approved rates.
- Exercise health, public schemes and public rates endpoints.

### B2 — Authentication and role-based access
- SMS provider integration, HMAC-only OTP storage, expiry, attempt limits and resend throttles.
- Turnstile validation and abuse controls.
- Hashed opaque session cookies, CSRF protection, session revocation and server-side role checks.
- Staff password plus MFA. No privileged account should rely on SMS OTP alone.

### B3 — Scheme administration and enrolment
- Draft/edit/publish scheme versions.
- Maker-checker publication and rate approvals.
- Customer enrolment with exact terms hash and acceptance timestamp.
- Generate fixed monthly instalment schedules; validate flexible contribution limits.

### B4 — Payments and gold-credit engine
- Razorpay order creation and signature/webhook verification.
- Idempotent webhook event processing.
- Offline payment entry and separate approval.
- Select approved business rate at the prescribed confirmation/approval moment.
- Atomic payment state transition and append-only gold-ledger credit.
- Integer-only paise/microgram arithmetic and database-enforced invariants.

### B5 — Customer and staff portals
- Customer dashboard, enrolments, payment history, gold ledger and membership QR.
- Staff customer lookup, offline payment recording and approval queues.
- Owner/admin reporting and controlled user management.

### B6 — Redemption and launch controls
- Jewellery invoice-linked redemption, customer authorisation and staff approval.
- Receipt/document handling in private R2.
- Notifications, reconciliation reports, backups and restore drills.
- Security, regulatory and legal review before any live scheme or payment activation.

## Deployment dependency

GitHub Pages can host the public React site, but it cannot run the Worker or D1 database. The backend must be deployed separately to Cloudflare Workers and connected to the frontend through an explicitly configured API origin and strict CORS allowlist, or the site can later move to Cloudflare Workers Static Assets so the SPA and API share one origin. Never place provider secrets in frontend environment variables.
