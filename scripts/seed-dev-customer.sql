-- DEVELOPMENT ONLY. Never apply this seed to staging or production.
-- Demo login mobile: +919999999999
-- Mock OTP in AUTH_PROVIDER=mock development mode: 123456
INSERT OR IGNORE INTO users (id, role, mobile_e164, mobile_verified_at, status)
VALUES ('dev-customer-001', 'CUSTOMER', '+919999999999', '2026-01-01T00:00:00.000Z', 'ACTIVE');

INSERT OR IGNORE INTO customer_profiles (user_id, customer_code, full_name, email, city, state)
VALUES ('dev-customer-001', 'DEV-CUST-001', 'Demo Customer', 'demo.customer@example.test', 'Visakhapatnam', 'Andhra Pradesh');
