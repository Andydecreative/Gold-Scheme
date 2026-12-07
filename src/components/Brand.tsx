import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';

const logoSrc = `${import.meta.env.BASE_URL}sri-adhilakshmi-logo.webp`;

export function BrandMark({ className = 'h-16 w-16' }: { className?: string }) {
  return (
    <img
      src={logoSrc}
      alt="Sri Adhilakshmi Jewellers"
      className={className}
      width="855"
      height="855"
      decoding="async"
    />
  );
}

export function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-3"
      aria-label={`${siteConfig.brandName} home`}
    >
      <span className={`flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-sm p-0.5 ${onDark ? 'bg-ivory' : 'bg-transparent'}`}>
        <BrandMark className="h-full w-full object-contain" />
      </span>
      <span className="flex flex-col gap-1">
        <span className={`font-sans text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${onDark ? 'text-gold' : 'text-gold-deep'}`}>
          {siteConfig.productName}
        </span>
        <span className={`font-serif text-sm italic leading-tight tracking-wide ${onDark ? 'text-ivory/75' : 'text-charcoal/65'}`}>
          Gold, thoughtfully saved.
        </span>
      </span>
    </Link>
  );
}
