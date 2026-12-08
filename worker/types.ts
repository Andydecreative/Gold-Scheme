/** Job shapes carried on the notifications queue. OTP values must never be placed in a job payload. */
export interface NotificationJob {
  notificationId: string; // row in `notifications`; the consumer loads the template + recipient from D1
  attempt?: number;
}

/** Bindings, variables and secrets available to the Worker. Mirrors wrangler.jsonc. */
export interface Env {
  // Variables (wrangler.jsonc "vars")
  ENVIRONMENT: 'development' | 'staging' | 'production';
  APP_ORIGIN: string;
  AUTH_PROVIDER: 'mock' | 'sms' | 'test' | 'google';
  FIREBASE_PROJECT_ID?: string;
  TEST_CUSTOMER_MOBILE?: string;
  TEST_CUSTOMER_OTP?: string;
  TURNSTILE_SITE_KEY: string;

  // Bindings
  DB: D1Database;
  STORAGE: R2Bucket; // PRIVATE bucket: never public; access only via short-lived signed URLs
  CACHE: KVNamespace; // rate-limit counters, rate cache; never source of truth for money
  NOTIFICATIONS_QUEUE: Queue<NotificationJob>;
  ASSETS: Fetcher;

  // Secrets (wrangler secret put). Optional here so the type reflects "may be unset locally".
  TURNSTILE_SECRET_KEY?: string;
  SESSION_SECRET?: string;
  OTP_HMAC_SECRET?: string;
  SMS_PROVIDER_API_KEY?: string;
  MSG91_AUTHKEY?: string;
  MSG91_TEMPLATE_ID?: string;
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
  RAZORPAY_WEBHOOK_SECRET?: string;
  WHATSAPP_API_TOKEN?: string;
}
