import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { schemes } from '../data/schemes';
import { Editable } from '../components/Editable';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';

export default function SchemesPage() {
  usePageTitle('Gold savings schemes');
  return (
    <>
      <PageHeader
        title="Gold savings schemes"
        intro="Two scheme types, each available in 22K or 24K gold. Amounts, durations and terms are set by the business per scheme."
      />
      <Section>
        <div className="space-y-14">
          {schemes.map((s) => (
            <article key={s.slug} className="grid gap-8 border-t border-beige pt-10 lg:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-sm text-gold-deep">{s.kind} scheme</p>
                <h2 className="mt-1 text-3xl">{s.name}</h2>
                <p className="mt-4 max-w-md text-charcoal/75">{s.summary}</p>
                <Link to={`/schemes/${s.slug}`} className="mt-6 inline-flex items-center gap-2 font-medium text-gold-deep underline-offset-4 hover:underline">
                  View scheme details <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
              <dl className="divide-y divide-beige border-y border-beige text-[0.95rem]">
                {s.keyTerms.map((t) => (
                  <div key={t.label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-charcoal/65">{t.label}</dt>
                    <dd className="text-right"><Editable value={t.value} /></dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
