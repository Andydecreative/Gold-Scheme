# API reference

Base path: `/api`. All responses are JSON with `Cache-Control: no-store`.
Errors use one envelope: `{ "error": { "code": string, "message": string, "requestId": string } }`.

## Implemented (Milestone 1)

### `GET /api/health`
Liveness + D1 connectivity. Public. Never returns internals.
`200 { "status": "ok" | "degraded", "environment": "development|staging|production", "database": "ok|unavailable" }`

## Reserved (return `501 not_implemented` until Milestone 2)

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/auth/otp/request` | Request a customer login OTP (Turnstile + rate limited) |
| POST | `/api/auth/otp/verify` | Verify OTP, create session cookie |
| POST | `/api/auth/logout` | Revoke session |
| POST | `/api/admin/auth/login` | Staff password + TOTP login |

## Global behaviour
* Unknown route: `404 not_found`. Known path, wrong method: `405 method_not_allowed`.
* If `AUTH_PROVIDER=mock` is configured outside `ENVIRONMENT=development`, **every** API request fails closed with `500 misconfigured`.

Every new endpoint must be added to this file in the same commit that introduces it.
