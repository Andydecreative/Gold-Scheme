import { ButtonLink } from '../components/Button';
import { PageHeader, Section } from '../components/Section';
import { siteConfig } from '../config/site';
import { usePageTitle } from '../lib/usePageTitle';

const b = siteConfig.brandName;

export const steps = [
  { title: 'Register', short: 'Sign in with your mobile number and a one-time password.', long: 'Enter your mobile number and the one-time password we send by SMS. New customers add a few basic details to complete their profile.' },
  { title: 'Choose a scheme', short: 'Pick a fixed monthly or flexible scheme in 22K or 24K.', long: 'Read the scheme terms, then enrol. You accept a specific version of the terms, and your enrolment keeps that version.' },
  { title: 'Make payments', short: 'Pay online, or at the store.', long: 'Pay online with UPI, cards or net banking. Or pay at the store by cash, bank transfer or UPI, and our staff record it for approval.' },
  { title: 'Gold is credited', short: 'Confirmed payments become grams.', long: 'When a payment is confirmed, it is converted into grams at the rate applicable at that moment. The credit and the rate used are recorded in your ledger and are never recalculated.' },
  { title: 'Use it for jewellery', short: `Redeem against a purchase at ${b}.`, long: `Choose jewellery at ${b} and use your accumulated gold towards the purchase, with approval from our staff. Cash redemption is not offered.` },
];

export default function HowItWorksPage() {
  usePageTitle('How it works');
  return (
    <>
      <PageHeader title="How gold savings works" intro="From your first payment to your jewellery purchase, every step is recorded." />
      <Section>
        <ol className="max-w-3xl space-y-10">
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-beige pt-6">
              <span className="figure font-serif text-4xl text-gold-deep">{i + 1}</span>
              <div>
                <h2 className="text-2xl">{s.title}</h2>
                <p className="mt-2 text-charcoal/75">{s.long}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="white">
        <h2 className="text-3xl">Which rate is applied?</h2>
        <div className="mt-6 grid max-w-3xl gap-8 text-charcoal/80 sm:grid-cols-2">
          <p><strong className="font-medium text-charcoal">Online payments.</strong> The rate applicable when the payment gateway confirms your payment.</p>
          <p><strong className="font-medium text-charcoal">Store payments.</strong> The rate applicable when {b} approves the payment record.</p>
        </div>
        <div className="mt-10"><ButtonLink to="/schemes">Explore gold schemes</ButtonLink></div>
      </Section>
    </>
  );
}
