import { siteConfig } from '../config/site';
import { PageHeader, Prose, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';

const b = siteConfig.brandName;

export default function AboutPage() {
  usePageTitle('About | 30 Years of Trust and Tradition');
  return (
    <>
      <PageHeader
        title={`About ${b}`}
        intro="Discover over three decades of jewellery craftsmanship, trusted relationships and designs that bring tradition and contemporary elegance together."
      />
      <Section>
        <Prose>
          <h2>A Legacy of Trust for Over 30 Years</h2>
          <p>
            Founded by P. A. Naidu Garu, Sri Adhilakshmi Jewellers has been built on a heritage of trust, tradition and a deep
            commitment to quality. For over 30 years, we have focused on bringing customers thoughtfully crafted jewellery,
            combining the beauty of traditional artistry with the appeal of contemporary design.
          </p>
          <p>
            Every piece reflects our passion for fine craftsmanship, timeless beauty and the values passed down through
            generations. We believe choosing jewellery is personal, which is why we place importance on attentive,
            personalised service and helping every customer find a piece that feels meaningful.
          </p>
          <h2>Traditional Craftsmanship, Contemporary Designs</h2>
          <p>
            From enduring traditional styles to elegant contemporary designs, our approach is guided by an appreciation
            for detail, quality and lasting beauty. Whether you are selecting jewellery for a celebration, a family
            occasion or everyday elegance, we aim to make your experience considered, welcoming and personal.
          </p>
          <h2>Gold Savings Scheme</h2>
          <p>
            Our gold savings scheme gives customers a structured way to save towards future jewellery purchases.
            Contributions are recorded and eligible gold credits are reflected in your account, so you can follow your
            savings history. Scheme amounts, duration, eligibility and other conditions are governed by the published
            terms of each scheme.
          </p>
          <h2>Visit Sri Adhilakshmi Jewellers</h2>
          <p>
            Experience the blend of tradition, elegance and quality at Sri Adhilakshmi Jewellers. We look forward to
            welcoming you.
          </p>
          <ul className="list-disc space-y-2 pl-6">{siteConfig.contact.locations.map((location) => <li key={location.name}><strong>{location.name}:</strong> {location.address}</li>)}</ul>
        </Prose>
      </Section>
    </>
  );
}
