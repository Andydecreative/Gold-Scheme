# Firebase Google sign-in implementation plan

This plan implements the approved direction in small, reviewable pull requests. It does not enable live authentication or payments automatically.

## Phase 0 — Architecture and prerequisites

- [x] Record Firebase + Cloudflare trust boundaries and rollout decision.
- [x] Define customer-only Google sign-in; keep staff/admin auth separate.
- [ ] Create development/staging and production Firebase projects.
- [ ] Confirm the production custom domain and preferred same-origin SPA/API hosting.
- [ ] Confirm whether existing staging customer records are to be linked or treated as test-only.

## Phase 1 — Firebase client foundation

- Add the Firebase Web SDK and typed environment configuration.
- Initialise Firebase only when the public app configuration is complete; fail closed with a clear setup message otherwise.
- Build a reusable Google-auth service using Firebase Google provider using `GoogleAuthProvider` and `signInWithPopup` or `signInWithRedirect`.
- Add OAuth popup/redirect handling, cancellation and provider error UX, accessible error states and reduced-motion-friendly UI.
- Collect mobile number only if needed for customer operations; do not treat Google sign-in as mobile verification.
- Add local Firebase Auth emulator/test configuration only for development; never use test bypasses in staging/production.

## Phase 2 — Worker Firebase token exchange

- Add a Firebase project ID configuration per Worker environment.
- Add an edge-compatible JWT verification dependency/implementation using Web Crypto and Google's Secure Token public certificates.
- Verify RS256 signature, key ID, audience, issuer, expiry, issued-at, auth time, UID and verified email claim.
- Cache certificate material according to upstream cache headers and test key rotation.
- Add `POST /api/auth/firebase/session` to exchange verified identity for an opaque D1 application session.
- Preserve `GET /api/auth/me`, logout, CSRF, cookie hashing and revocation.
- Add strict generic error handling and rate limiting.

## Phase 3 — D1 identity mapping and registration

- Add unique Firebase UID mapping with a migration and integrity tests.
- Implement an explicit account-linking policy for existing customers.
- Implement the three-step registration/profile-completion journey.
- Prevent duplicate accounts and account enumeration.
- Do not let Firebase auto-created identities gain customer data access until linked to an active D1 customer.
- Store only the profile fields the business needs and the appropriate consent record.

## Phase 4 — Customer portal integration

- Add authenticated customer route guards based on the Worker session, not local UI state alone.
- Add customer profile and dashboard endpoints with server-side CUSTOMER role checks.
- Show scheme enrolments, confirmed payment history and ledger-derived gold balance only.
- Preserve separate 22K and 24K balances and all ledger invariants.

## Phase 5 — Staging validation and cutover

- Configure Firebase authorized domains, India-only Google provider enablement and OAuth authorised domains and staging secrets.
- Test the full security matrix in the architecture decision record.
- Compare SMS delivery/cost and abuse telemetry.
- Migrate/link existing test identities in a controlled manner.
- Disable MSG91 customer OTP only after staging acceptance and explicit production cutover approval.

## Required configuration (never commit secrets)

Frontend public build variables:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_APP_ID`

Worker environment variables/secrets:
- `FIREBASE_PROJECT_ID` (environment-specific non-secret variable)
- `SESSION_SECRET` (existing secret)
- Existing app origin, D1, KV and Turnstile bindings as applicable.

Firebase web config is public app-identification configuration, not a substitute for backend authorization. Never put service-account private keys or Admin SDK credentials in the browser or repository.

## Acceptance criteria

- No customer can access D1 data by supplying a UID or phone number without a verified Firebase token and active D1 account.
- A verified Firebase identity maps to exactly one internal D1 customer.
- Session cookies remain HttpOnly, Secure, hashed at rest, revocable and CSRF-protected.
- Unknown, duplicate, suspended and unlinked accounts receive safe, non-enumerating outcomes.
- Staff/admin routes remain inaccessible to customer identities.
- No payment, gold-credit, rate-lock, redemption or ledger-write functionality is enabled by this work.
- Staging and production use separate Firebase projects and separate Worker/D1 resources.
