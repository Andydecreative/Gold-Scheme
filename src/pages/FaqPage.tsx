import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { faqs, type FaqItem } from '../data/faq';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';
export function FaqList({items}:{items:FaqItem[]}){return <div className="divide-y divide-beige border-y border-beige">{items.map(f=><details key={f.question} className="group py-1"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-xl text-charcoal [&::-webkit-details-marker]:hidden">{f.question}<ChevronDown className="shrink-0 text-gold-deep transition-transform group-open:rotate-180" size={20}/></summary><p className="max-w-2xl pb-5 text-charcoal/75">{f.answer}</p></details>)}</div>}
export default function FaqPage(){usePageTitle('Frequently asked questions');const categories=Array.from(new Set(faqs.map(f=>f.category)));return <><PageHeader title="Frequently asked questions" intro="Find clear information about our provisional gold savings scheme structure, payments, gold credits and jewellery redemption."/><Section><div className="max-w-4xl space-y-12">{categories.map(category=><section key={category}><h2 className="mb-5 text-2xl">{category}</h2><FaqList items={faqs.filter(f=>f.category===category)}/></section>)}<p className="text-charcoal/75">Need more help? <Link to="/contact" className="font-medium text-green underline decoration-gold underline-offset-4">Contact us</Link>.</p></div></Section></>}

