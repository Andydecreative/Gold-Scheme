# Architecture decision: Firebase phone authentication with Cloudflare backend

- Status: Proposed; implementation gated on Firebase project configuration and staging validation.
- Date: 2026-12-08
- Decision: Firebase Authentication is the customer identity provider for mobile-number + SMS OTP. Cloudflare Workers and D1 remain the application backend and system of record.

## Context

The current customer sign-in flow uses Worker endpoints backed by the MSG91 OTP provider and creates opaque, HttpOnly application sessions. The storefront is a React/Vite application. Cloudflare Worker routes customer APIs and D1 stores users, profiles, sessions, scheme enrolments, payments and the append-only gold ledger.

The chosen customer experience is mobile number + OTP only. No customer password is required. Staff/admin authentication remains separate and must use password plus MFA; Firebase phone-only customer authentication must not be used for privileged accounts.

## Decision and trust boundaries

1. The browser uses the Firebase Web SDK to start phone sign-in with Firebase reCAPTCHA app verification and to confirm the SMS code.
2. After successful confirmation, the browser obtains a Firebase ID token and sends it to the Worker over HTTPS.
3. The Worker verifies the Firebase ID token signature and claims using Google's published Secure Token signing certificates. Verification must enforce RS256, a known key ID, exact Firebase project audience, exact issuer `https://securetoken.google.com/<projectId>`, non-empty subject/UID, valid `exp`, `iat`, and `auth_time`, and a verified phone number claim in E.164 format.
4. The Worker maps the verified Firebase UID to a D1 user record. A client-supplied UID, phone number, role or account status is never authoritative.
5. The Worker creates or reuses a revocable, opaque application session in D1 and returns it only in a Secure, HttpOnly cookie. The session is independent of the Firebase ID token and retains the existing CSRF protection model.
6. All protected application APIs authenticate the application session, load the active D1 user, and enforce roles server-side. Gold balances are still derived from the append-only D1 ledger.

Firebase identifies the person; D1 determines whether that identity is an active Sri Adhilakshmi customer and what the person may do.

## Customer journeys

### Returning customer

- Enter Indian mobile number.
- Complete Firebase reCAPTCHA and request SMS OTP.
- Confirm OTP with Firebase.
- Send Firebase ID token to Worker to establish the application session.
- Worker verifies token, resolves Firebase UID to an active customer in D1 and creates the session.
- Redirect to customer dashboard when available.

### New customer registration

- Step 1: collect minimum profile details (name; email only if the business requires it).
- Step 2: collect and confirm the mobile number.
- Step 3: Firebase SMS OTP verification.
- After verified identity, Worker creates or links the D1 customer profile under a controlled registration endpoint.
- Duplicate mobile numbers, already-linked Firebase UIDs, inactive/suspended accounts and incomplete registrations must be handled explicitly. Do not silently create a second customer record.
- Record privacy notice and consent version/timestamp where legally required.

The UI should use a three-step, branded modal/panel inspired by the reference interaction, without copying another jeweller's branding, artwork or exact copy. No password field is part of this mobile-OTP-only customer journey.

## Data model

- Add a nullable, unique `firebase_uid` column to the D1 user identity record (or a dedicated external-identities table if the existing schema needs multiple providers later).
- Backfill/link existing customers only through a verified, controlled migration or authenticated account-linking process. Never match and link solely from a browser-supplied phone number.
- Keep D1's internal user ID as the stable application/customer foreign key for enrolments, payments, redemptions and ledger rows.
- Do not store Firebase ID tokens, SMS OTP values, reCAPTCHA responses or Firebase refresh tokens in D1.
- Keep role and account status in D1; do not accept customer roles from Firebase client claims.

## Worker session and API contract

- Replace customer OTP request/verify endpoints with a token exchange endpoint, e.g. `POST /api/auth/firebase/session`, accepting only a Firebase ID token.
- Validate request origin and content type, apply abuse controls, verify the Firebase token, resolve the D1 account, then create the existing opaque session cookie.
- Preserve `GET /api/auth/me` and CSRF-protected `POST /api/auth/logout` semantics.
- Use the existing secure session cookie policy; production frontend and Worker should share a site/origin where possible. Avoid relying on third-party cookies across GitHub Pages and workers.dev.
- Do not enable registration or account auto-provisioning until the D1 account-linking and duplicate-account policy is implemented and tested.
- Return generic sign-in errors to avoid account enumeration.

## Firebase project setup requirements

- Create separate Firebase projects for development/staging and production.
- Enable Firebase Authentication Phone provider.
- Configure SMS region policy to allow only required destinations (initially India, +91) and monitor SMS abuse/cost.
- Link a billing account as required for Firebase phone SMS.
- Add exact development/staging/production web domains to Authorized domains.
- Configure the Firebase Web SDK public app configuration in frontend build variables. These values identify the Firebase app; they are not service-account secrets.
- Keep reCAPTCHA app verification enabled. Never disable app verification in production.
- Consider Firebase App Check / Identity Platform after initial phone-auth validation.
- Configure test phone numbers only in non-production Firebase projects; never use fixed OTPs or test phone numbers in production.
- Review Firebase SMS delivery and pricing for Indian networks before launch.

## Security requirements

- Verify Firebase ID-token signatures and all required claims on the Worker; decoding a JWT is not verification.
- Cache Google's signing certificates according to their HTTP cache headers and support key rotation.
- Enforce HTTPS, strict CORS allowlists, request origin checks, rate limits and generic error messages.
- Use D1 account status and role for authorization. Firebase UID alone is not permission to access any customer record.
- Keep sessions opaque, hashed at rest, HttpOnly, Secure, SameSite appropriate to deployment, time-limited and revocable. Preserve CSRF checks for state-changing cookie-authenticated requests.
- Ensure account linking cannot be hijacked by changing a profile phone number without re-verification.
- Maintain audit events for account creation/linking, status changes and privileged actions.
- Staff/admin access remains separate with password + MFA.
- Phone-only authentication is vulnerable to phone-number reassignment/SIM takeover; explain the risk and provide a support process for lost/reassigned numbers.
- Define session invalidation behaviour for disabled Firebase users and account suspensions. Firebase ID-token verification alone does not check token revocation; use a controlled revocation strategy and short application-session lifetime.

## Rollout and rollback

- Keep current MSG91 implementation available behind a temporary staging-only feature flag while Firebase is validated; do not allow both providers to create identities in production simultaneously.
- Deploy Firebase integration to a dedicated staging Worker and staging Firebase project first.
- Test new and returning customer flows, wrong/expired OTP, SMS throttling, reCAPTCHA failure, unknown UID, inactive D1 account, duplicate mobile, logout, session expiry, CSRF failure, token expiry, key rotation and revoked/suspended accounts.
- Do not activate payment, gold-credit, redemption or ledger writes as part of this authentication change.
- Production cutover requires verified customer-identity mapping, backup, rollback plan, legal/privacy review and operational monitoring.

## Consequences

- Firebase handles SMS OTP delivery and identity lifecycle.
- The Worker remains authoritative for customer access and business logic.
- MSG91 OTP code paths become legacy and can be removed only after staging parity and migration approval.
- GitHub Pages alone cannot host the Worker backend. For reliable cookie sessions, prefer serving the SPA and API from the same custom site through Cloudflare Workers Static Assets, or use a same-site custom domain configuration.
