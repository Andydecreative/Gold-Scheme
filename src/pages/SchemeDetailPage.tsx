import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { schemes } from '../data/schemes';
import { ButtonLink } from '../components/Button';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';
import NotFoundPage from './NotFoundPage';

export default function SchemeDetailPage() {
  const { slug } = useParams();
  const scheme = schemes.find(s => s.slug === slug);
  usePageTitle(scheme?.name ?? 'Scheme details');
  if (!scheme) return <NotFoundPage />;
  return (
    <>
      <PageHeader title={scheme.name} intro={scheme.summary} />
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Your scheme journey</p>
            <h2 className="mt-3 text-4xl text-green-deep">Simple to follow. Clearly recorded.</h2>
            <ol className="mt-8 border-t border-beige">{scheme.howItWorks.map((item,i)=><li key={item} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-beige py-5"><span className="figure font-serif text-2xl text-gold-deep">0{i+1}</span><p className="text-charcoal/75">{item}</p></li>)}</ol>
            <h2 className="mt-12 text-3xl text-green-deep">Designed around clarity</h2>
            <ul className="mt-6 space-y-4">{scheme.benefits.map(item=><li key={item} className="flex gap-3 text-charcoal/75"><Check size={18} className="mt-1 shrink-0 text-gold-deep"/>{item}</li>)}</ul>
          </div>
          <aside className="h-fit border border-gold/40 bg-ivory">
            <div className="bg-green-deep p-7 text-ivory"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">At a glance</p><h2 className="mt-3 text-3xl text-ivory">Scheme details</h2><p className="mt-2 text-sm text-ivory/70">Review the key settings below. Final values are published in the approved scheme offer.</p></div>
            <dl className="divide-y divide-beige px-6">{scheme.keyTerms.map(t=><div key={t.label} className="flex justify-between gap-4 py-4 text-sm"><dt className="text-charcoal/60">{t.label}</dt><dd className="max-w-[58%] text-right font-medium text-charcoal">{t.value}</dd></div>)}</dl>
            <div className="flex gap-3 px-6 pb-6 pt-3"><ShieldCheck className="shrink-0 text-gold-deep" size={19}/><p className="text-xs leading-6 text-charcoal/60">Your enrolment will retain the version of the terms you accept.</p></div>
          </aside>
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-5 border-t border-beige pt-8"><ButtonLink to="/contact">Ask our team</ButtonLink><Link to="/schemes" className="inline-flex items-center gap-2 text-sm font-semibold text-green-deep underline decoration-gold underline-offset-4"><ArrowLeft size={16}/> All schemes</Link><Link to="/how-it-works" className="inline-flex items-center gap-2 text-sm font-semibold text-green-deep underline decoration-gold underline-offset-4">How it works <ArrowRight size={16}/></Link></div>
      </Section>
      <Section tone="green"><p className="max-w-3xl text-sm leading-7 text-ivory/75">Scheme information shown here is illustrative until the jeweller publishes an approved offer. No bonus, return, guaranteed gold quantity or maturity benefit is implied. Please review the final terms before enrolling.</p></Section>
    </>
  );
}
