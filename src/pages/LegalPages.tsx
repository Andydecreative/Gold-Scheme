import { siteConfig } from '../config/site';
import { Editable } from '../components/Editable';
import { PageHeader, Prose, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';

function Draft({ title, topics }: { title: string; topics: string[] }) {
  usePageTitle(title);
  return (
    <>
      <PageHeader title={title} />
      <Section>
        <Prose>
          <p>
            <Editable value={`[This page is a structural draft. The final text must be written or approved by ${siteConfig.brandName}'s legal adviser before launch.]`} />
          </p>
          <h2>Sections to be provided</h2>
          <ul>{topics.map((t) => <li key={t}>{t}</li>)}</ul>
        </Prose>
      </Section>
    </>
  );
}

export function PrivacyPage() {
  return (
    <Draft
      title="Privacy policy"
      topics={[
        'What personal data is collected (name, mobile number, date of birth, address, optional email and photo) and why',
        'Lawful basis, consent and notice under the Digital Personal Data Protection Act, 2023',
        'How data is stored, secured and retained',
        'Who data is shared with (payment gateway, SMS provider) and for what purpose',
        'Customer rights: access, correction, erasure and grievance redressal',
        'Grievance officer contact details',
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <Draft
      title="Terms and conditions"
      topics={[
        'Eligibility and account responsibilities',
        'Scheme enrolment, versioned scheme terms and acceptance',
        'Payments, rate application and gold crediting',
        'Late, missed and cancelled instalments',
        'Maturity and jewellery-only redemption, including making charges, GST and purity rules',
        'Refunds, reversals and dispute handling',
        'Limitation of liability, governing law and jurisdiction',
      ]}
    />
  );
}
