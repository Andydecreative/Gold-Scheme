import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';
import { initializeApp, getApps } from 'firebase/app';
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
          <div className="mt-5 flex gap-3 border-l-2 border-gold bg-ivory p-4 text-[0.95rem] text-charcoal/75" role="status"><Lock size={20} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" /><p>{note}</p></div>
          {children}
        </div>
      </div>
    </div>
  );
}

const input = 'mt-1.5 w-full rounded-sm border border-charcoal/30 bg-white px-3 py-3 text-lg disabled:cursor-not-allowed disabled:bg-beige/40 disabled:text-charcoal/50';
type AuthUser = { id: string; role: string };
type FirebaseConfig = { apiKey: string; authDomain: string; projectId: string; appId: string };
function firebaseConfig(): FirebaseConfig | null {
  const config = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
    appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
  };
  return Object.values(config).every(Boolean) ? config as FirebaseConfig : null;
}
function firebaseAuth() {
  const config = firebaseConfig();
  if (!config) throw new Error('Google sign-in is not configured yet. Please try again later.');
  const app = getApps().find((item) => item.name === 'sri-adhilakshmi-auth') || initializeApp(config, 'sri-adhilakshmi-auth');
  return getAuth(app);
}

export function CustomerLoginPage() {
  usePageTitle('Customer login', { noindex: true });
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [csrfToken, setCsrfToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const apiConfigured = Boolean(import.meta.env.VITE_API_BASE_URL);
  const firebaseReady = Boolean(firebaseConfig());

  useEffect(() => {
    if (!apiConfigured) return;
    apiRequest('/api/auth/me').then(async (response) => {
      if (!response.ok) return;
      const data = await response.json() as { user: AuthUser; csrfToken: string };
      setUser(data.user); setCsrfToken(data.csrfToken);
    }).catch(() => undefined);
  }, [apiConfigured]);

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      const credential = await signInWithPopup(firebaseAuth(), new GoogleAuthProvider());
      const idToken = await credential.user.getIdToken();
      const response = await apiRequest('/api/auth/firebase/session', {
        method: 'POST',
        body: JSON.stringify({ idToken, fullName: fullName.trim(), mobile: '+91' + mobile }),
      });
      const data = await response.json() as { user?: AuthUser; csrfToken?: string; error?: string; message?: string };
      if (!response.ok || !data.user || !data.csrfToken) throw new Error(getApiError(data, 'We could not complete registration. Please contact the showroom if you already have an account.'));
      setUser(data.user); setCsrfToken(data.csrfToken); setMessage('Your account is ready. You are securely signed in.');
    } catch (err) {
      const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
      if (code === 'auth/popup-closed-by-user') setError('Google sign-in was cancelled. You can try again when ready.');
      else setError(err instanceof Error ? err.message : 'Unable to sign in with Google.');
    } finally { setBusy(false); }
  }

  async function signOut() {
    setBusy(true); setError('');
    try {
      await apiRequest('/api/auth/logout', { method: 'POST', headers: { 'X-CSRF-Token': csrfToken } });
      setUser(null); setMessage('You have signed out.');
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to sign out.'); }
    finally { setBusy(false); }
  }

  return (
    <Shell title="Customer login" note="Create your customer account with Google and your mobile number. Your mobile number is collected for showroom contact and is not verified by Google.">
      {!apiConfigured && <p className="mt-6 rounded-sm border border-gold/40 bg-white p-4 text-sm leading-6 text-charcoal/75">The customer authentication API has not been configured for this website yet.</p>}
      {!firebaseReady && <p className="mt-6 rounded-sm border border-gold/40 bg-white p-4 text-sm leading-6 text-charcoal/75">Firebase web configuration is still required before Google sign-in can be used.</p>}
      {user ? (
        <div className="mt-8 rounded-sm border border-gold/40 bg-white p-6">
          <ShieldCheck size={28} className="text-green-deep" />
          <h2 className="mt-3 font-serif text-2xl text-green-deep">You’re signed in</h2>
          <p className="mt-2 text-sm text-charcoal/70">Your customer session is active. Your account dashboard will be available as the customer portal is completed.</p>
          <button type="button" onClick={signOut} disabled={busy} className="mt-6 w-full rounded-sm bg-green-deep px-5 py-3 text-sm font-medium text-ivory disabled:opacity-50">{busy ? 'Please wait…' : 'Sign out'}</button>
        </div>
      ) : (
        <form onSubmit={signIn} className="mt-8 space-y-5">
          <div><label htmlFor="fullName" className="text-sm text-charcoal/70">Full name</label><input id="fullName" autoComplete="name" required minLength={2} maxLength={120} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" className={input} disabled={busy} /></div>
          <div><label htmlFor="mobile" className="text-sm text-charcoal/70">Mobile number</label><div className="flex gap-2"><span className={input + ' w-16 text-center'} aria-hidden="true">+91</span><input id="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" maxLength={10} required value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" className={input} disabled={busy} /></div></div>
          <button type="submit" disabled={busy || !apiConfigured || !firebaseReady || fullName.trim().length < 2 || mobile.length !== 10} className="flex w-full items-center justify-center gap-3 rounded-sm bg-white border border-charcoal/20 px-6 py-3 font-medium text-charcoal hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-50">
            <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5.1c-1.8 1.2-4 1.9-6.8 1.9-5.2 0-9.6-3.5-11.2-8.2H5.9v5.3A20 20 0 0 0 24 44z"/><path fill="#FBBC05" d="M12.8 27.7a12 12 0 0 1 0-7.4V15H5.9a20 20 0 0 0 0 17.9z"/><path fill="#EA4335" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.9 15l6.9 5.3C14.4 15.6 18.8 12.1 24 12.1z"/></svg>
            {busy ? 'Connecting to Google…' : 'Continue with Google'}
          </button>
          <p className="text-xs leading-5 text-charcoal/60">By continuing, you agree that Sri Adhilakshmi Jewellers may use these details to create and manage your customer account. Google verifies your Google identity, not your mobile number.</p>
        </form>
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
