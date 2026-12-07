import { ArrowRight, BadgeCheck, CreditCard, Gem, IdCard, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { PageHeader, Section } from '../components/Section';
import { siteConfig } from '../config/site';
import { usePageTitle } from '../lib/usePageTitle';

const b = siteConfig.brandName;
export const steps = [
  { title: 'Register', short: 'Create your customer profile using your registered mobile number.', long: 'Begin with your mobile number and complete the basic customer details requested during registration. Your account is intended for your personal use.' },
  { title: 'Choose a scheme', short: 'Review the scheme and its terms before enrolling.', long: 'Compare Fixed Monthly and Flexible options, select the available gold purity and read the full scheme terms. Your enrolment is tied to the exact version of the terms you accept.' },
  { title: 'Make a contribution', short: 'Pay online or record an eligible payment at the showroom.', long: 'Online payment is confirmed by the payment provider. If you pay at the showroom, a team member records the payment and it remains pending until an authorised administrator approves it.' },
  { title: 'See your gold credit', short: 'Confirmed contributions are converted at the applicable rate.', long: 'Once the payment is confirmed or approved, the contribution is converted into gold quantity using the applicable approved rate. The transaction records the rate and quantity credited; past credits are not recalculated.' },
  { title: 'Use gold towards jewellery', short: 'Apply your eligible accumulated gold to a jewellery purchase.', long: `At the applicable scheme stage, your accumulated gold may be used towards an eligible jewellery purchase at ${b}, subject to the published terms and store verification. Cash redemption is not offered.` },
];
const icons=[UserRound,IdCard,CreditCard,BadgeCheck,Gem];
export default function HowItWorksPage() {
  usePageTitle('How it works | Gold savings');
  return (
    <>
      <PageHeader title="A clear journey, from contribution to gold." intro="Understand each stage of the gold savings experience before you enrol. The final scheme rules and eligibility will always be shown in the approved terms." />
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">The journey</p><h2 className="mt-4 text-4xl text-green-deep">Five considered steps.</h2><p className="mt-5 text-charcoal/70">Your account keeps a record of scheme enrolment, contributions and confirmed gold credits, so you can follow the activity associated with your membership.</p></div>
          <ol className="border-t border-beige">{steps.map((s,i)=>{const Icon=icons[i];return <li key={s.title} className="grid grid-cols-[3.5rem_1fr] gap-5 border-b border-beige py-7"><div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold-deep"><Icon size={21}/></div><div><div className="flex flex-wrap items-baseline gap-x-4 gap-y-1"><span className="figure text-xs font-semibold tracking-[0.2em] text-gold-deep">STEP 0{i+1}</span><h3 className="text-2xl text-green-deep">{s.title}</h3></div><p className="mt-2 font-medium text-charcoal/80">{s.short}</p><p className="mt-2 max-w-2xl text-sm leading-7 text-charcoal/65">{s.long}</p></div></li>})}</ol>
        </div>
      </Section>
      <Section>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">When is the gold rate set?</p><h2 className="mt-3 text-4xl text-green-deep">A rate linked to payment confirmation.</h2>
        <div className="mt-10 grid gap-0 md:grid-cols-2 md:divide-x md:divide-beige">
          <article className="py-4 md:pr-10"><p className="text-sm font-semibold uppercase tracking-wider text-gold-deep">Online payments</p><h3 className="mt-3 text-2xl text-green-deep">After gateway confirmation</h3><p className="mt-3 text-charcoal/70">The applicable approved rate is captured after the server verifies a successful payment confirmation from the payment provider.</p></article>
          <article className="border-t border-beige py-8 md:border-t-0 md:py-4 md:pl-10"><p className="text-sm font-semibold uppercase tracking-wider text-gold-deep">Showroom payments</p><h3 className="mt-3 text-2xl text-green-deep">After authorised approval</h3><p className="mt-3 text-charcoal/70">A team member records the payment. Gold is credited only after an authorised administrator approves that record.</p></article>
        </div>
      </Section>
      <Section tone="green">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center"><div><h2 className="text-3xl text-ivory">Know the details before you join.</h2><p className="mt-3 max-w-2xl text-ivory/75">Scheme duration, contribution limits, eligibility and maturity conditions are governed by the approved terms shown for each scheme.</p></div><Link to="/faq" className="inline-flex items-center gap-2 font-semibold text-gold underline underline-offset-4">Read FAQs <ArrowRight size={17}/></Link></div>
        <div className="mt-8"><ButtonLink to="/schemes">Explore gold schemes</ButtonLink></div>
      </Section>
    </>
  );
}
