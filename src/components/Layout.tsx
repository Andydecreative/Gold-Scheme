import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { MapPin, Menu, MessageCircle, Phone, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { Wordmark } from './Brand';
import { ButtonLink } from './Button';
import { Editable } from './Editable';

const nav = [
  { to: '/catalogue', label: 'Jewellery' },
  { to: '/schemes', label: 'Gold savings' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/about', label: 'Our story' },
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
  const link = ({ isActive }: { isActive: boolean }) => `border-b-2 py-4 text-xs font-semibold uppercase tracking-[0.13em] transition-colors hover:border-gold hover:text-green-deep ${isActive ? 'border-gold text-green-deep' : 'border-transparent text-charcoal/75'}`;
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_2px_18px_rgba(30,35,30,0.06)]">
      <div className="border-b border-beige bg-green-deep text-center text-[10px] font-medium uppercase tracking-[0.2em] text-ivory sm:text-xs"><Container className="py-2">Sri Adhilakshmi Jewellers · A legacy of trust and craftsmanship</Container></div>
      <Container className="flex h-[76px] items-center justify-between gap-4">
        <Link to="/" aria-label="Sri Adhilakshmi Jewellers home" className="shrink-0"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-7 lg:flex xl:gap-9">{nav.map((n) => <NavLink key={n.to} to={n.to} className={link}>{n.label}</NavLink>)}</nav>
        <div className="flex items-center gap-2 text-green-deep">
          <Link to="/catalogue" aria-label="Search jewellery" className="hidden rounded-full p-2 hover:bg-ivory sm:inline-flex"><Search size={19}/></Link>
          <Link to="/login" aria-label="Customer account" className="rounded-full p-2 hover:bg-ivory"><UserRound size={19}/></Link>
          <Link to="/catalogue" aria-label="Jewellery catalogue" className="rounded-full p-2 hover:bg-ivory"><ShoppingBag size={19}/></Link>
          <button type="button" className="rounded-sm p-2 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>{open ? <X size={23}/> : <Menu size={23}/>}</button>
        </div>
      </Container>
      <div className="hidden border-t border-beige lg:block"><Container className="flex h-10 items-center justify-center gap-10 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal/65"><Link to="/catalogue" className="hover:text-gold-deep">Shop jewellery</Link><Link to="/catalogue#collections" className="hover:text-gold-deep">Collections</Link><Link to="/schemes" className="text-gold-deep hover:text-green-deep">Gold savings scheme</Link><Link to="/contact" className="hover:text-gold-deep">Visit our showrooms</Link></Container></div>
      {open && <nav id="mobile-nav" aria-label="Main" className="border-t border-beige bg-white lg:hidden"><Container className="flex flex-col gap-1 py-3">{nav.map((n) => <NavLink key={n.to} to={n.to} className={(s) => `${link(s)} border-0 py-3 text-sm`}>{n.label}</NavLink>)}<Link to="/login" className="py-3 text-sm font-semibold text-gold-deep">Customer login</Link></Container></nav>}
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
          <div className="mb-6 flex flex-wrap gap-3">
            <a href={`tel:${contact.phoneTel}`} aria-label={`Call ${contact.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-sm text-ivory transition-colors hover:bg-green hover:text-white">
              <Phone size={16} /> Call showroom
            </a>
            <a href={contact.whatsappUrl} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-medium text-green-deep transition-colors hover:bg-ivory">
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
          <div className="space-y-4">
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
