import { siteConfig } from '../config/site';
import { Editable } from '../components/Editable';
import { PageHeader, Prose, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';

const b = siteConfig.brandName;

export default function AboutPage() {
  usePageTitle('About');
  return (
    <>
      <PageHeader title={`About ${b}`} />
      <Section>
        <Prose>
          <p><Editable value={`[Our story: to be written by ${b}. Do not publish history, awards or certifications until confirmed.]`} /></p>
          <h2>What we do</h2>
          <p><Editable value={`[Describe ${b}'s jewellery offering in your own words.]`} /></p>
          <h2>About the gold savings programme</h2>
          <p>
            The programme lets customers save towards jewellery in rupees and accumulate gold in grams. Each payment is recorded
            in a ledger with the rate used, and the balance shown to you is always derived from those records.
          </p>
          <h2>Visit us</h2>
          <p><Editable value={siteConfig.contact.address} /></p>
        </Prose>
      </Section>
    </>
  );
}
