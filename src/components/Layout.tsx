import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { Wordmark } from './Brand';
import { ButtonLink } from './Button';
import { Editable } from './Editable';

const nav = [
  { to: '/schemes', label: 'Gold schemes' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const link = ({ isActive }: { isActive: boolean }) =>
    `py-2 text-[0.95rem] transition-colors hover:text-gold ${isActive ? 'text-gold' : 'text-ivory/90'}`;

  return (
    <header className="border-b border-gold/25 bg-green-deep">
      <Container className="flex h-20 items-center justify-between">
        <Wordmark onDark />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={link}>{n.label}</NavLink>
          ))}
          <ButtonLink to="/login" variant="onDark">Customer login</ButtonLink>
        </nav>
        <button
          type="button"
          className="rounded-sm p-2 text-ivory lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-gold/25 bg-green-deep text-ivory lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={(s) => `${link(s)} py-3 text-lg`}>{n.label}</NavLink>
            ))}
            <div className="pt-3"><ButtonLink to="/login">Customer login</ButtonLink></div>
          </Container>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const { contact, legal } = siteConfig;
  const col = 'space-y-2 text-[0.95rem] text-ivory/75';
  const a = 'transition-colors hover:text-gold';
  return (
    <footer className="bg-green-deep text-ivory">
      <Container className="grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Wordmark onDark />
          <p className="mt-4 max-w-xs text-[0.95rem] text-ivory/70">Gold savings schemes that convert every rupee you save into recorded grams.</p>
        </div>
        <div>
          <h2 className="mb-3 font-serif text-lg text-ivory">Explore</h2>
          <ul className={col}>
            {nav.map((n) => (<li key={n.to}><Link className={a} to={n.to}>{n.label}</Link></li>))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-serif text-lg text-ivory">Policies</h2>
          <ul className={col}>
            <li><Link className={a} to="/privacy">Privacy policy</Link></li>
            <li><Link className={a} to="/terms">Terms and conditions</Link></li>
            <li><Link className={a} to="/login">Customer login</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-serif text-lg text-ivory">Contact</h2>
          <ul className={col}>
            <li><a className={a} href={`tel:${contact.phoneTel}`}>{contact.phone}</a></li>
            <li><a className={a} href={contact.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp: {contact.whatsappDisplay}</a></li>
            <li><a className={a} href={contact.mapsUrl} target="_blank" rel="noreferrer">View showroom on Google Maps</a></li>
            <li><Editable value={contact.email} /></li>
            <li>{contact.address}</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-ivory/15">
        <Container className="flex flex-col gap-2 py-6 text-sm text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} <Editable value={legal.entityName} />. GSTIN: <Editable value={legal.gstin} /></p>
          <Link to="/admin/login" className="hover:text-gold">Staff sign-in</Link>
        </Container>
      </div>
    </footer>
  );
}

export function PublicLayout() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main" className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  );
}
