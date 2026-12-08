-- Link customer accounts to Firebase Authentication identities.
-- Mobile remains a required contact field, but Google sign-in does not verify its ownership.
ALTER TABLE users ADD COLUMN firebase_uid TEXT;
CREATE UNIQUE INDEX uq_users_firebase_uid ON users(firebase_uid) WHERE firebase_uid IS NOT NULL;
