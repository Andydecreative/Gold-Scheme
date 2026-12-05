import { Link, useParams } from 'react-router-dom';
import { schemes } from '../data/schemes';
import { ButtonLink } from '../components/Button';
import { Editable } from '../components/Editable';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';
import NotFoundPage from './NotFoundPage';

export default function SchemeDetailPage() {
  const { slug } = useParams();
  const scheme = schemes.find((s) => s.slug === slug);
  usePageTitle(scheme?.name);
  if (!scheme) return <NotFoundPage />;

  return (
    <>
      <PageHeader title={scheme.name} intro={scheme.summary} />
      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl">How it works</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-6 text-charcoal/80">
              {scheme.howItWorks.map((h) => <li key={h}>{h}</li>)}
            </ol>
            <h2 className="mt-12 text-2xl">Benefits</h2>
            <ul className="mt-5 list-disc space-y-2 pl-6 text-charcoal/80">
              {scheme.benefits.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl">Key terms</h2>
            <dl className="mt-5 divide-y divide-beige border-y border-beige text-[0.95rem]">
              {scheme.keyTerms.map((t) => (
                <div key={t.label} className="flex justify-between gap-4 py-3">
                  <dt className="text-charcoal/65">{t.label}</dt>
                  <dd className="text-right"><Editable value={t.value} /></dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[0.95rem] text-charcoal/70">
              Scheme terms are versioned. When you enrol you accept a specific version, and your enrolment keeps that version
              even if the terms are updated later. Gold is redeemable for jewellery only.
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap gap-3 border-t border-beige pt-10">
          <ButtonLink to="/login">Log in to enrol</ButtonLink>
          <Link to="/schemes" className="inline-flex items-center px-4 py-3 font-medium text-gold-deep underline underline-offset-4">All schemes</Link>
        </div>
      </Section>
    </>
  );
}
