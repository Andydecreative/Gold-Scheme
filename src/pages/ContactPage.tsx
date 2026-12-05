import { siteConfig } from '../config/site';
import { Editable } from '../components/Editable';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';

export default function ContactPage() {
  usePageTitle('Contact');
  const rows = [
    ['Phone', siteConfig.contact.phone],
    ['Email', siteConfig.contact.email],
    ['Address', siteConfig.contact.address],
    ['Opening hours', siteConfig.contact.hours],
    ['Grievance officer', siteConfig.legal.grievanceOfficer],
  ] as const;
  return (
    <>
      <PageHeader title="Contact us" intro="Questions about a scheme or your account? Reach us using the details below." />
      <Section>
        <dl className="max-w-2xl divide-y divide-beige border-y border-beige">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
              <dt className="text-charcoal/65">{k}</dt>
              <dd><Editable value={v} /></dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
