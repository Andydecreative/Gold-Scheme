import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { siteConfig } from '../config/site';
import { BrandMark } from '../components/Brand';
import { usePageTitle } from '../lib/usePageTitle';

function Shell({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-5 py-16">
      <BrandMark className="h-10 w-10" />
      <h1 className="mt-6 text-4xl">{title}</h1>
      <div className="mt-5 flex gap-3 rounded-sm border border-beige bg-white p-4 text-[0.95rem] text-charcoal/80" role="status">
        <Lock size={20} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
        <p>{note}</p>
      </div>
      {children}
    </div>
  );
}

const input = 'mt-1.5 w-full rounded-sm border border-charcoal/30 bg-white px-3 py-3 text-lg disabled:cursor-not-allowed disabled:bg-beige/40 disabled:text-charcoal/50';

/** Customer sign-in is reserved for the production OTP flow; public demo is read-only. */
export function CustomerLoginPage() {
  usePageTitle('Customer login');
  return (
    <Shell title="Customer login" note="Secure mobile OTP sign-in is being prepared. It will be enabled after the customer authentication service is configured.">
      <fieldset disabled className="mt-8">
        <label htmlFor="mobile" className="text-sm text-charcoal/70">Mobile number</label>
        <div className="flex gap-2">
          <span className={`${input} w-16 text-center`} aria-hidden="true">+91</span>
          <input id="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" className={input} />
        </div>
        <button type="button" className="mt-6 w-full cursor-not-allowed rounded-sm bg-beige px-6 py-3 font-medium text-charcoal/50">Send OTP</button>
      </fieldset>
      <div className="mt-8 rounded-sm border border-gold/40 bg-white p-5">
        <p className="font-serif text-xl text-green-deep">Explore a demo customer account</p>
        <p className="mt-2 text-sm leading-6 text-charcoal/65">Preview a sample customer dashboard using fictional information. No sign-in is required.</p>
        <Link to="/demo-account" className="mt-4 inline-flex w-full items-center justify-center rounded-sm bg-green-deep px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-green">View demo account</Link>
      </div>
      <p className="mt-8 text-[0.95rem] text-charcoal/70">
        Need help? <Link to="/contact" className="font-medium text-gold-deep underline underline-offset-4">Contact {siteConfig.brandName}</Link>.
      </p>
    </Shell>
  );
}

/** Placeholder staff entry point. Privileged accounts will require password plus a second factor. */
export function AdminLoginPage() {
  usePageTitle('Staff sign-in', { noindex: true });
  return (
    <Shell title="Staff sign-in" note="Staff sign-in is not enabled yet. Owner, admin and staff accounts will require a second authentication step.">
      <fieldset disabled className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="text-sm text-charcoal/70">Work email</label>
          <input id="email" type="email" autoComplete="username" className={input} />
        </div>
        <div>
          <label htmlFor="password" className="text-sm text-charcoal/70">Password</label>
          <input id="password" type="password" autoComplete="current-password" className={input} />
        </div>
        <button type="button" className="w-full cursor-not-allowed rounded-sm bg-beige px-6 py-3 font-medium text-charcoal/50">Continue</button>
      </fieldset>
      <p className="mt-8 text-[0.95rem]"><Link to="/" className="font-medium text-gold-deep underline underline-offset-4">Back to website</Link></p>
    </Shell>
  );
}
