import { ChevronDown, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { faqs, type FaqItem } from '../data/faq';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';

export function FaqList({items}:{items:FaqItem[]}) {
  return <div className="divide-y divide-beige border-y border-beige">{items.map((f,i)=><details key={f.question} className="group py-1"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left font-serif text-xl text-green-deep marker:hidden [&::-webkit-details-marker]:hidden"><span>{f.question}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-deep transition-transform group-open:rotate-180"><ChevronDown size={17}/></span></summary><p className="max-w-3xl pb-6 pr-12 text-[0.95rem] leading-7 text-charcoal/70">{f.answer}</p></details>)}</div>;
}
export default function FaqPage() {
  usePageTitle('Frequently asked questions');
  const categories=Array.from(new Set(faqs.map(f=>f.category)));
  return (
    <>
      <PageHeader title="Clarity at every step." intro="Straightforward answers about scheme choices, contributions, gold rates, account access and using your accumulated gold towards jewellery." />
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.55fr_1.45fr]">
          <aside><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Customer guide</p><h2 className="mt-3 text-4xl text-green-deep">Good to know.</h2><p className="mt-5 text-sm leading-7 text-charcoal/65">These answers describe the proposed scheme experience. The approved scheme terms and privacy notice will govern the service when it launches.</p><a href="https://wa.me/918179210034" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-green-deep underline decoration-gold underline-offset-4"><MessageCircle size={17}/> Ask us on WhatsApp</a></aside>
          <div className="space-y-12">{categories.map((category,i)=><section key={category}><div className="mb-5 flex items-center gap-3"><span className="figure text-xs font-semibold tracking-[0.2em] text-gold-deep">0{i+1}</span><h2 className="text-2xl text-green-deep">{category}</h2></div><FaqList items={faqs.filter(f=>f.category===category)}/></section>)}</div>
        </div>
      </Section>
      <Section tone="green"><div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center"><div><h2 className="text-3xl text-ivory">Still have a question?</h2><p className="mt-2 text-ivory/70">Our team will be happy to help you understand the scheme information.</p></div><Link to="/contact" className="inline-flex items-center gap-2 font-semibold text-gold underline underline-offset-4">Contact us <MessageCircle size={17}/></Link></div></Section>
    </>
  );
}
