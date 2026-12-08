# Firebase Google sign-in rollout notes

## Customer registration
The initial customer flow uses Firebase Google sign-in plus a required Indian mobile contact number and full name. Google verifies the Google identity/email only; the submitted mobile number is not marked as verified.

The Worker verifies Firebase ID tokens itself (RS256 signature against Google's Secure Token JWKS, project audience/issuer, expiry, auth time, subject and verified email). The browser never supplies an internal user ID or role.

New accounts are created in D1 only after token verification. Existing D1 accounts are never automatically linked using an unverified mobile number or matching email; a collision returns a generic account-link-required response for assisted verification by staff. Customer records receive a Firebase UID mapping and a seven-day opaque, HttpOnly, Secure session cookie. Raw Firebase ID tokens and raw session tokens are not stored.

## Configuration
Frontend build variables:
- VITE_FIREBASE_API_KEY
- VITE_FIREBASE_AUTH_DOMAIN
- VITE_FIREBASE_PROJECT_ID
- VITE_FIREBASE_APP_ID
- VITE_API_BASE_URL

Worker variables:
- AUTH_PROVIDER=google
- FIREBASE_PROJECT_ID=sri-adhilakshmi-jewellers
- APP_ORIGIN must be the exact allowed frontend origin
- SESSION_SECRET remains a Cloudflare secret

Do not commit Firebase service-account credentials. Firebase web configuration is public application configuration, not a server credential.

## Deployment limitation
GitHub Pages and a workers.dev API are different sites. Browsers may block the cross-site session cookie even with credentialed CORS. Reliable production sessions should use a same-site custom domain / same-origin Worker-hosted SPA before production cutover. This PR does not disable the existing OTP routes or activate Google in staging/production by itself.

## Data model and account linking
Migration 0002 adds a unique nullable Firebase UID to users. Existing accounts are not silently merged. A customer with a pre-existing mobile/email match must be linked through an authenticated staff-assisted process after identity and customer ownership checks.

## Safety boundaries
This does not enable payments, enrolments, rate locking, gold ledger writes, staff authentication or privileged roles. Customer accounts are CUSTOMER only.
