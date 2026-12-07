import { FileCheck2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/site';
import { PageHeader, Prose, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';
import { ButtonLink } from '../components/Button';

function PendingLegal({title,kind}:{title:string;kind:'privacy'|'terms'}) {
  usePageTitle(title,{noindex:true});
  const privacy=kind==='privacy';
  const points=privacy?[
    'The categories of customer information collected and the purposes for using it.',
    'How account, scheme, payment and transaction information is stored and protected.',
    'The service providers who may process information, such as payment and messaging providers.',
    'How customers may request access, correction or deletion, and how grievances are handled.',
    'The retention periods and contact details of the designated grievance officer.',
  ]:[
    'Eligibility, enrolment requirements and customer account responsibilities.',
    'Scheme-specific contribution amounts, duration, purity and versioned terms.',
    'Payment confirmation, rate application, gold-credit records and reversals.',
    'Maturity requirements and jewellery-only redemption conditions.',
    'Applicable charges, taxes, cancellation, dispute handling and governing law.',
  ];
  return <>
    <PageHeader title={privacy?'Your privacy matters.':'Clear terms. Informed decisions.'} intro={privacy?'We are preparing a complete privacy notice explaining how customer information will be handled.':'The final scheme terms will explain the conditions that apply before a customer enrols.'}/>
    <Section tone="white">
      <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
        <div className="flex h-fit items-start gap-4 border border-gold/35 bg-ivory p-6"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-deep text-gold">{privacy?<ShieldCheck size={23}/>:<FileCheck2 size={23}/>}</span><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">Publication status</p><h2 className="mt-2 text-xl text-green-deep">Pending formal approval</h2><p className="mt-2 text-sm leading-6 text-charcoal/65">This page is not the final legal notice and should not be relied on as contractual terms.</p></div></div>
        <Prose>
          <h2>{privacy?'What the privacy notice will cover':'What the scheme terms will cover'}</h2>
          <p>{privacy?`${siteConfig.brandName} will publish a detailed notice before customer registration is opened. It will explain the information needed to operate customer accounts and the choices available to customers.`:'Each scheme will have its own approved terms. Customers will be able to review the applicable version before confirming enrolment.'}</p>
          <ul>{points.map(p=><li key={p}>{p}</li>)}</ul>
          <h2>Before the service launches</h2>
          <p>The final text must be reviewed and approved by the business and its legal adviser. Until then, customer registration, payments and scheme enrolment should not be treated as open for public use.</p>
        </Prose>
      </div>
      <div className="mt-12 border-t border-beige pt-8"><p className="mb-5 text-sm text-charcoal/65">For general enquiries, please contact {siteConfig.brandName}.</p><ButtonLink to="/contact">Contact our team</ButtonLink></div>
    </Section>
  </>;
}
export function PrivacyPage(){return <PendingLegal title="Privacy policy" kind="privacy"/>;}
export function TermsPage(){return <PendingLegal title="Terms and conditions" kind="terms"/>;}
