import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { Wordmark } from './Brand';
import { ButtonLink } from './Button';
import { Editable } from './Editable';

const nav = [
  { to: '/schemes', label: 'Gold schemes' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/about', label: 'About us' },
  { to: '/faq', label: 'FAQs' },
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
          {nav.map((n) => <NavLink key={n.to} to={n.to} className={link}>{n.label}</NavLink>)}
          <ButtonLink to="/login" variant="onDark">Customer login</ButtonLink>
        </nav>
        <button type="button" className="rounded-sm p-2 text-ivory lg:hidden" aria-expanded={open}
          aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>
      {open && <nav id="mobile-nav" aria-label="Main" className="border-t border-gold/25 bg-green-deep text-ivory lg:hidden">
        <Container className="flex flex-col gap-1 py-4">
          {nav.map((n) => <NavLink key={n.to} to={n.to} className={(s) => `${link(s)} py-3 text-lg`}>{n.label}</NavLink>)}
          <div className="pt-3"><ButtonLink to="/login">Customer login</ButtonLink></div>
        </Container>
      </nav>}
    </header>
  );
}

function Footer() {
  const { contact, legal } = siteConfig;
  const heading = 'mb-4 font-serif text-xl text-ivory';
  const item = 'text-sm leading-6 text-ivory/70 transition-colors hover:text-gold';
  return (
    <footer className="bg-green-deep text-ivory">
      <Container className="grid gap-x-12 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1.4fr]">
        <div>
          <Wordmark onDark />
          <p className="mt-5 max-w-xs text-sm leading-7 text-ivory/65">
            A legacy of trust, fine craftsmanship and thoughtful service. Discover gold savings with Sri Adhilakshmi Jewellers.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${contact.phoneTel}`} aria-label={`Call ${contact.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-sm text-ivory transition-colors hover:bg-green hover:text-white">
              <Phone size={16} /> Call showroom
            </a>
            <a href={contact.whatsappUrl} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-medium text-green-deep transition-colors hover:bg-ivory">
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h2 className={heading}>Explore</h2>
          <ul className="space-y-2.5">
            {nav.map((n) => <li key={n.to}><Link className={item} to={n.to}>{n.label}</Link></li>)}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Customer care</h2>
          <ul className="space-y-2.5">
            <li><Link className={item} to="/login">Customer login</Link></li>
            <li><Link className={item} to="/faq">Frequently asked questions</Link></li>
            <li><Link className={item} to="/privacy">Privacy policy</Link></li>
            <li><Link className={item} to="/terms">Terms & conditions</Link></li>
            <li><Link className={item} to="/admin/login">Staff sign-in</Link></li>
          </ul>
        </div>

        <div>
          <h2 className={heading}>Get in touch</h2>
          <div className="space-y-4">
            <a href={`tel:${contact.phoneTel}`} className="flex items-center gap-3 text-sm text-ivory/80 hover:text-gold">
              <Phone size={17} className="shrink-0 text-gold" /><span>{contact.phone}</span>
            </a>
            <a href={contact.whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-ivory/80 hover:text-gold">
              <MessageCircle size={17} className="shrink-0 text-gold" /><span>{contact.whatsappDisplay}</span>
            </a>
            {contact.locations.map((location) => (
              <div key={location.name} className="flex gap-3 text-sm leading-6 text-ivory/70">
                <MapPin size={17} className="mt-1 shrink-0 text-gold" />
                <div><p className="font-medium text-ivory">{location.name}</p><p>{location.address}</p>
                  <a className="mt-1 inline-block text-gold underline underline-offset-4 hover:text-ivory"
                    href={location.mapsUrl} target="_blank" rel="noreferrer">Get directions</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-ivory/15">
        <Container className="flex flex-col gap-3 py-5 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} <Editable value={legal.entityName} />. All rights reserved. <span className="mx-1">·</span> GSTIN: <Editable value={legal.gstin} /></p>
          <p><Link to="/privacy" className="hover:text-gold">Privacy</Link><span className="mx-2">·</span><Link to="/terms" className="hover:text-gold">Terms</Link></p>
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
