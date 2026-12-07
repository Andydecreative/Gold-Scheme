# API contract

Base path: `/api`. Responses are JSON. Errors use `{ "error": { "code": "...", "message": "...", "requestId": "..." } }`.
The API is served by the Cloudflare Worker; GitHub Pages currently hosts only the static frontend.

## Available endpoints

### GET /health
Operational check. Returns service status, environment and D1 availability.

### GET /public/schemes
Returns only schemes marked available whose active date window includes the current server time, and the latest published version for each. Draft and retired versions are excluded. Money fields are integer paise.

### GET /public/rates
Returns the latest approved business rate for each purity whose effective time has arrived. Values are integer paise per gram. The response is marked `purpose: DISPLAY_ONLY`.

**Important:** A displayed rate is not a payment quote or a rate lock. The payment-credit service must independently select and snapshot an approved rate at the correct confirmation/approval moment, then create the payment and gold-ledger credit atomically. A third-party benchmark must never directly credit customer gold.

## Planned but disabled endpoints

- `POST /auth/otp/request`, `POST /auth/otp/verify`, `POST /auth/logout`
- Customer profile, enrolment and ledger endpoints
- Staff/admin scheme and rate management endpoints
- Payment order creation, gateway webhook verification and offline-payment approval
- Jewellery redemption, receipt and audit endpoints

Authentication stays disabled until SMS delivery, OTP HMAC, rate limits, Turnstile, secure sessions, CSRF protection and role checks are implemented and tested. Do not enable mock OTP outside local development.

## Financial conventions

- Money: integer paise.
- Gold quantity: integer micrograms.
- Rates: integer paise per gram.
- Gold balances are derived from the append-only ledger.
- Payment webhook processing must be idempotent.
- Offline payments require maker-checker approval.
- Scheme enrolments retain the exact immutable terms version accepted at enrolment.
