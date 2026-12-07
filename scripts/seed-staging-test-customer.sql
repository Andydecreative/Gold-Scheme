-- STAGING TEST ACCOUNT ONLY. Apply only to the isolated gold-savings-staging database.
-- The fixed OTP is configured separately as a Cloudflare Worker secret and is not stored here.
INSERT OR IGNORE INTO users (id, role, mobile_e164, mobile_verified_at, status)
VALUES ('staging-test-customer-001', 'CUSTOMER', '+919985632260', '2026-12-08T00:00:00.000Z', 'ACTIVE');

INSERT OR IGNORE INTO customer_profiles (user_id, customer_code, full_name, email, city, state)
VALUES ('staging-test-customer-001', 'STAGE-TEST-001', 'Test Customer', NULL, 'Visakhapatnam', 'Andhra Pradesh');
