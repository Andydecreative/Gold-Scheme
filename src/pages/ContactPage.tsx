import { siteConfig } from '../config/site';
import { Editable } from '../components/Editable';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';

export default function ContactPage() {
  usePageTitle('Contact');
  const { contact } = siteConfig;
  return (
    <>
      <PageHeader title="Visit or contact us" intro="We would be happy to hear from you. Call, message us on WhatsApp, or visit our showroom in Gajapathi Nagar, Visakhapatnam." />
      <Section>
        <dl className="max-w-3xl divide-y divide-beige border-y border-beige">
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
            <dt className="text-charcoal/65">Phone</dt>
            <dd><a className="underline decoration-beige underline-offset-4 hover:text-gold-deep" href={`tel:${contact.phoneTel}`}>{contact.phone}</a></dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
            <dt className="text-charcoal/65">WhatsApp</dt>
            <dd><a className="font-medium text-green underline underline-offset-4" href={contact.whatsappUrl} target="_blank" rel="noreferrer">Chat with Sri Adhilakshmi Jewellers · {contact.whatsappDisplay}</a></dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
            <dt className="text-charcoal/65">Showroom address</dt>
            <dd>{contact.address}<div className="mt-2"><a className="text-gold-deep underline underline-offset-4" href={contact.mapsUrl} target="_blank" rel="noreferrer">View location on Google Maps</a></div></dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
            <dt className="text-charcoal/65">Email</dt>
            <dd><Editable value={contact.email} /></dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
            <dt className="text-charcoal/65">Opening hours</dt>
            <dd><Editable value={contact.hours} /></dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
            <dt className="text-charcoal/65">Grievance officer</dt>
            <dd><Editable value={siteConfig.legal.grievanceOfficer} /></dd>
          </div>
        </dl>
      </Section>
    </>
  );
}
