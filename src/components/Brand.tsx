import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';

export function BrandMark({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Sri Adhilakshmi Jewellers emblem">
      <rect x="1" y="1" width="46" height="46" rx="23" fill="#104333" />
      <circle cx="24" cy="24" r="18.5" fill="none" stroke="#C6A13D" strokeWidth="0.8" />
      <path d="M24 10.5c-2.2 4.2-2.2 7.1 0 9.2 2.2-2.1 2.2-5 0-9.2Z" fill="#E5C66F" />
      <path d="M23 20c-5.8-5.1-10.1-3.2-9.2 1.5.6 3.1 4.3 4.8 9.2 5.3-3.3-3.3-3.3-5.5 0-6.8Z" fill="#C6A13D" />
      <path d="M25 20c5.8-5.1 10.1-3.2 9.2 1.5-.6 3.1-4.3 4.8-9.2 5.3 3.3-3.3 3.3-5.5 0-6.8Z" fill="#C6A13D" />
      <path d="M24 20.5c-2.8 3.1-4.2 6.4-4.2 9.8 0 3.1 1.6 5.4 4.2 7.2 2.6-1.8 4.2-4.1 4.2-7.2 0-3.4-1.4-6.7-4.2-9.8Z" fill="#E5C66F" />
      <path d="M14.5 29.5c2.7 4.2 5.9 6.2 9.5 6.2s6.8-2 9.5-6.2" fill="none" stroke="#E5C66F" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="24" cy="24" r="2" fill="#104333" />
    </svg>
  );
}

export function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label={`${siteConfig.brandName} home`}>
      <BrandMark className="h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-[1.03]" />
      <span className="flex flex-col gap-0.5">
        <span className={`font-serif text-xl font-semibold leading-none tracking-tight sm:text-2xl ${onDark ? 'text-ivory' : 'text-charcoal'}`}>{siteConfig.brandName}</span>
        <span className={`text-[0.62rem] font-medium uppercase tracking-[0.22em] ${onDark ? 'text-gold' : 'text-gold-deep'}`}>{siteConfig.productName}</span>
      </span>
    </Link>
  );
}
