import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';

export function BrandMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#202020" />
      <path d="M16 6l8 7-8 13-8-13z" fill="#C5A46D" />
      <path d="M8 13h16" stroke="#202020" strokeWidth="1.2" />
    </svg>
  );
}

export function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${siteConfig.brandName} home`}>
      <BrandMark />
      <span className={`font-serif text-2xl leading-none ${onDark ? 'text-ivory' : 'text-charcoal'}`}>{siteConfig.brandName}</span>
    </Link>
  );
}
