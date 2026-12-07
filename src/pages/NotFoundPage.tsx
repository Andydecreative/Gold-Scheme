import { ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { Container } from '../components/Layout';
import { usePageTitle } from '../lib/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page not found');
  return <section className="relative isolate overflow-hidden bg-green-deep text-ivory"><div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-gold/20"/><Container className="relative py-24 sm:py-36"><p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Sri Adhilakshmi Jewellers</p><p className="mt-12 font-serif text-8xl leading-none text-gold/80">404</p><h1 className="mt-5 max-w-2xl text-4xl text-ivory sm:text-5xl">This page seems to have wandered.</h1><p className="mt-5 max-w-lg text-ivory/70">The page may have moved or the address may be incorrect. Let us help you find your way back.</p><div className="mt-9 flex flex-wrap gap-4"><ButtonLink to="/">Back to home</ButtonLink><Link to="/schemes" className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-gold underline underline-offset-4"><Search size={16}/> Explore gold schemes</Link></div><Link to="/" className="mt-12 inline-flex items-center gap-2 text-sm text-ivory/55 hover:text-gold"><ArrowLeft size={15}/> Return to the beginning</Link></Container></section>;
}
