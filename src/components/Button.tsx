import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'onDark';

const styles: Record<Variant, string> = {
  primary: 'bg-gold text-charcoal hover:bg-[#b8955a]',
  secondary: 'border border-charcoal/70 text-charcoal hover:bg-charcoal hover:text-ivory',
  onDark: 'border border-ivory/60 text-ivory hover:bg-ivory hover:text-charcoal',
};

export function ButtonLink({ to, variant = 'primary', children }: { to: string; variant?: Variant; children: ReactNode }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-sm px-6 py-3 text-base font-medium transition-colors ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
