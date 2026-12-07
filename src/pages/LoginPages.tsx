import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/site';
import { BrandMark } from '../components/Brand';
import { usePageTitle } from '../lib/usePageTitle';
import { apiRequest, getApiError } from '../lib/api';

function Shell({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden bg-ivory py-14 sm:py-20">
      <div aria-hidden="true" className="absolute -right-24 top-0 h-80 w-80 rounded-full border border-gold/25" />
      <div aria-hidden="true" className="absolute -right-12 top-12 h-56 w-56 rounded-full border border-gold/15" />
      <div className="relative mx-auto w-full max-w-lg px-5">
        <div className="border border-gold/35 bg-white p-7 shadow-[0_24px_70px_rgba(41,37,31,0.08)] sm:p-10">
          <div className="flex items-center gap-4"><BrandMark className="h-14 w-14" /><div><p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">{siteConfig.productName}</p><p className="mt-1 font-serif text-lg text-green-deep">{siteConfig.brandName}</p></div></div>
          <div className="mt-9 border-t border-beige pt-7"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">Member access</p><h1 className="mt-2 text-4xl text-green-deep">{title}</h1></div>
          <div className="mt-5 flex gap-3 border-l-2 border-gold bg-ivory p-4 text-[0.95rem] text-charcoal/75" role="status">
            <Lock size={20} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
            <p>{note}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

const input = 'mt-1.5 w-full rounded-sm border border-charcoal/30 bg-white px-3 py-3 text-lg disabled:cursor-not-allowed disabled:bg-beige/40 disabled:text-charcoal/50';
type AuthUser = { id: string; role: string };

export function CustomerLoginPage() {
  usePageTitle('Customer login', { noindex: true });
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [challengeId, setChallengeId] = useState('');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [csrfToken, setCsrfToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!import.meta.env.VITE_API_BASE_URL) return;
    apiRequest('/api/auth/me').then(async (response) => {
      if (!response.ok) return;
      const data = await response.json() as { user: AuthUser; csrfToken: string };
      setUser(data.user);
      setCsrfToken(data.csrfToken);
    }).catch(() => undefined);
  }, []);

  async function sendOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(''); setMessage('');
    try {
      const response = await apiRequest('/api/auth/otp/request', {
        method: 'POST',
        body: JSON.stringify({ mobile: '+91' + mobile }),
      });
      const data = await response.json() as { challengeId?: string; expiresInSeconds?: number; error?: string; message?: string };
      if (!response.ok || !data.challengeId) throw new Error(getApiError(data, 'We could not start sign-in. Please try again.'));
      setChallengeId(data.challengeId);
      setMessage('Your verification code is ready. Enter the six-digit OTP to continue.');
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to connect to the sign-in service.'); }
    finally { setBusy(false); }
  }

  async function verifyOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(''); setMessage('');
    try {
      const response = await apiRequest('/api/auth/otp/verify', {
        method: 'POST',
        body: JSON.stringify({ mobile: '+91' + mobile, challengeId, otp }),
      });
      const data = await response.json() as { user?: AuthUser; csrfToken?: string; error?: string; message?: string };
      if (!response.ok || !data.user || !data.csrfToken) throw new Error(getApiError(data, 'The OTP could not be verified.'));
      setUser(data.user);
      setCsrfToken(data.csrfToken);
      setMessage('You are securely signed in.');
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to verify the OTP.'); }
    finally { setBusy(false); }
  }

  async function signOut() {
    setBusy(true); setError('');
    try {
      await apiRequest('/api/auth/logout', { method: 'POST', headers: { 'X-CSRF-Token': csrfToken } });
      setUser(null); setChallengeId(''); setOtp(''); setMessage('You have signed out.');
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to sign out.'); }
    finally { setBusy(false); }
  }

  const apiConfigured = Boolean(import.meta.env.VITE_API_BASE_URL);
  return (
    <Shell title="Customer login" note="Sign in securely with your registered mobile number and a one-time password.">
      {!apiConfigured && <p className="mt-6 rounded-sm border border-gold/40 bg-white p-4 text-sm leading-6 text-charcoal/75">Customer sign-in is not connected yet. The website administrator must configure the authentication API before login can be used.</p>}
      {user ? (
        <div className="mt-8 rounded-sm border border-gold/40 bg-white p-6">
          <ShieldCheck size={28} className="text-green-deep" />
          <h2 className="mt-3 font-serif text-2xl text-green-deep">You’re signed in</h2>
          <p className="mt-2 text-sm text-charcoal/70">Your customer session is active. Your account dashboard will be available as the customer portal is completed.</p>
          <button type="button" onClick={signOut} disabled={busy} className="mt-6 w-full rounded-sm bg-green-deep px-5 py-3 text-sm font-medium text-ivory disabled:opacity-50">{busy ? 'Please wait…' : 'Sign out'}</button>
        </div>
      ) : (
        <>
          <form onSubmit={sendOtp} className="mt-8">
            <label htmlFor="mobile" className="text-sm text-charcoal/70">Mobile number</label>
            <div className="flex gap-2">
              <span className={input + ' w-16 text-center'} aria-hidden="true">+91</span>
              <input id="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" maxLength={10} required value={mobile} onChange={(e) => { setMobile(e.target.value.replace(/\D/g, '').slice(0, 10)); setChallengeId(''); }} placeholder="10-digit mobile number" className={input} disabled={busy || !apiConfigured} />
            </div>
            <button type="submit" disabled={busy || !apiConfigured || mobile.length !== 10} className="mt-6 w-full rounded-sm bg-green-deep px-6 py-3 font-medium text-ivory hover:bg-green disabled:cursor-not-allowed disabled:opacity-50">{busy ? 'Please wait…' : 'Send OTP'}</button>
          </form>
          {challengeId && <form onSubmit={verifyOtp} className="mt-6 border-t border-beige pt-6">
            <label htmlFor="otp" className="text-sm text-charcoal/70">Enter six-digit OTP</label>
            <input id="otp" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="••••••" className={input} disabled={busy} />
            <button type="submit" disabled={busy || otp.length !== 6} className="mt-4 w-full rounded-sm bg-gold-deep px-6 py-3 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50">{busy ? 'Verifying…' : 'Verify OTP & sign in'}</button>
          </form>}
        </>
      )}
      {message && <p className="mt-5 text-sm text-green-deep" role="status">{message}</p>}
      {error && <p className="mt-5 text-sm text-red-700" role="alert">{error}</p>}
      <p className="mt-8 text-[0.95rem] text-charcoal/70">Need help? <Link to="/contact" className="font-medium text-gold-deep underline underline-offset-4">Contact {siteConfig.brandName}</Link>.</p>
    </Shell>
  );
}

/** Privileged staff accounts will require a password and a second authentication factor. */
export function AdminLoginPage() {
  usePageTitle('Staff sign-in', { noindex: true });
  return (
    <Shell title="Staff sign-in" note="Staff sign-in is not enabled yet. Owner, admin and staff accounts will require a second authentication step.">
      <fieldset disabled className="mt-8 space-y-5">
        <div><label htmlFor="email" className="text-sm text-charcoal/70">Work email</label><input id="email" type="email" autoComplete="username" className={input} /></div>
        <div><label htmlFor="password" className="text-sm text-charcoal/70">Password</label><input id="password" type="password" autoComplete="current-password" className={input} /></div>
        <button type="button" className="w-full cursor-not-allowed rounded-sm bg-beige px-6 py-3 font-medium text-charcoal/50">Continue</button>
      </fieldset>
      <p className="mt-8 text-[0.95rem]"><Link to="/" className="font-medium text-gold-deep underline underline-offset-4">Back to website</Link></p>
    </Shell>
  );
}
