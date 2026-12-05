import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { faqs, type FaqItem } from '../data/faq';
import { Editable } from '../components/Editable';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-beige border-y border-beige">
      {items.map((f) => (
        <details key={f.question} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-xl [&::-webkit-details-marker]:hidden">
            {f.question}
            <ChevronDown className="shrink-0 transition-transform group-open:rotate-180" size={20} aria-hidden="true" />
          </summary>
          <p className="max-w-2xl pb-5 text-charcoal/75"><Editable value={f.answer} /></p>
        </details>
      ))}
    </div>
  );
}

export default function FaqPage() {
  usePageTitle('Frequently asked questions');
  return (
    <>
      <PageHeader title="Frequently asked questions" />
      <Section>
        <div className="max-w-3xl">
          <FaqList items={faqs} />
          <p className="mt-10 text-charcoal/75">Something else? <Link to="/contact" className="font-medium text-gold-deep underline underline-offset-4">Contact us</Link>.</p>
        </div>
      </Section>
    </>
  );
}
