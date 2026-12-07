import { Link, useParams } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
import { schemes } from '../data/schemes';
import { ButtonLink } from '../components/Button';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';
import NotFoundPage from './NotFoundPage';
export default function SchemeDetailPage(){
 const {slug}=useParams(); const scheme=schemes.find(s=>s.slug===slug); usePageTitle(scheme?.name); if(!scheme)return <NotFoundPage/>;
 return <><PageHeader title={scheme.name} intro={scheme.summary}/><Section><div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">How this scheme works</p><ol className="mt-6 space-y-5">{scheme.howItWorks.map((item,i)=><li key={item} className="flex gap-4 border-b border-beige pb-5"><span className="figure font-serif text-2xl text-gold-deep">{String(i+1).padStart(2,'0')}</span><p className="text-charcoal/80">{item}</p></li>)}</ol><h2 className="mt-12 text-2xl">What you can expect</h2><ul className="mt-5 space-y-3">{scheme.benefits.map(item=><li key={item} className="flex gap-3 text-charcoal/80"><Check size={18} className="mt-1 shrink-0 text-gold-deep"/>{item}</li>)}</ul></div>
 <aside className="h-fit border border-gold/35 bg-white"><div className="bg-green-deep p-6 text-ivory"><p className="text-xs uppercase tracking-[0.2em] text-gold">Scheme at a glance</p><h2 className="mt-2 text-2xl text-ivory">Key details</h2></div><dl className="divide-y divide-beige px-6">{scheme.keyTerms.map(t=><div key={t.label} className="flex justify-between gap-4 py-4 text-sm"><dt className="text-charcoal/65">{t.label}</dt><dd className="text-right font-medium text-charcoal">{t.value}</dd></div>)}</dl><p className="px-6 pb-6 text-xs leading-relaxed text-charcoal/60">These are provisional descriptions, not an active offer. Final scheme terms, eligibility and benefits are subject to jeweller approval and publication.</p></aside></div>
 <div className="mt-12 flex flex-wrap gap-4 border-t border-beige pt-8"><ButtonLink to="/contact">Ask us about this scheme</ButtonLink><Link to="/schemes" className="inline-flex items-center gap-2 py-3 text-green underline decoration-gold underline-offset-4"><ArrowLeft size={16}/> All schemes</Link></div></Section></>;
}