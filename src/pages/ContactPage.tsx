import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/site';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';

export default function ContactPage() {
  usePageTitle('Contact | Showrooms in Visakhapatnam & Srungavarapukota');
  const { contact } = siteConfig;
  return (
    <>
      <PageHeader title="Visit our showrooms" intro="We would love to welcome you. Call our team, chat with us on WhatsApp, or visit either Sri Adhilakshmi Jewellers location." />
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <a href={`tel:${contact.phoneTel}`} className="flex items-center gap-4 border border-beige bg-white p-5 transition-colors hover:border-gold">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green/10 text-green"><Phone size={21} /></span>
            <span><span className="block text-sm text-charcoal/60">Call us</span><span className="font-medium">{contact.phone}</span></span>
          </a>
          <a href={contact.whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 border border-beige bg-white p-5 transition-colors hover:border-gold">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green/10 text-green"><MessageCircle size={21} /></span>
            <span><span className="block text-sm text-charcoal/60">Chat on WhatsApp</span><span className="font-medium">{contact.whatsappDisplay}</span></span>
          </a>
        </div>
      </Section>
      <Section tone="white">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">Find us</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Our showroom locations</h2>
          <p className="mt-3 text-charcoal/70">Visit the branch most convenient for you. Use the map to plan your route.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {contact.locations.map((location) => (
            <article key={location.name} className="overflow-hidden border border-beige bg-ivory">
              <div className="aspect-[16/10] bg-beige">
                <iframe
                  title={`Map showing ${location.name}`}
                  src={location.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full"
                />
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-gold-deep" />
                  <div>
                    <h3 className="text-2xl">{location.name}</h3>
                    <p className="mt-2 text-sm leading-7 text-charcoal/75">{location.address}</p>
                    <a href={location.mapsUrl} target="_blank" rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green underline decoration-gold underline-offset-4 hover:text-gold-deep">
                      Get directions on Google Maps <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
