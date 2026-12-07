import { MapPin, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/site';
import { PageHeader, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';
import { ButtonLink } from '../components/Button';

export default function ContactPage() {
  usePageTitle('Contact | Sri Adhilakshmi Jewellers');
  const {contact}=siteConfig;
  return <>
    <PageHeader title="We would be delighted to welcome you." intro="Visit a Sri Adhilakshmi Jewellers showroom, speak with our team or send us a message. We look forward to helping you."/>
    <Section tone="white">
      <div className="grid gap-5 md:grid-cols-2">
        <a href={`tel:${contact.phoneTel}`} className="group flex items-center gap-5 border border-beige bg-ivory p-6 transition-colors hover:border-gold"><span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-deep text-gold"><Phone size={22}/></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">Call our showroom</span><span className="mt-1 block font-serif text-2xl text-green-deep">{contact.phone}</span></span><ArrowUpRight className="text-gold-deep transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></a>
        <a href={contact.whatsappUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-5 border border-beige bg-ivory p-6 transition-colors hover:border-gold"><span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-deep text-gold"><MessageCircle size={22}/></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">WhatsApp</span><span className="mt-1 block font-serif text-2xl text-green-deep">{contact.whatsappDisplay}</span></span><ArrowUpRight className="text-gold-deep transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></a>
      </div>
    </Section>
    <Section>
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Find your nearest showroom</p><h2 className="mt-3 text-4xl text-green-deep">Two places to visit.</h2></div><p className="max-w-md text-sm leading-7 text-charcoal/65">Choose the location most convenient for you. Directions open in Google Maps.</p></div>
      <div className="grid gap-8 lg:grid-cols-2">{contact.locations.map((location,i)=><article key={location.name} className="overflow-hidden border border-gold/30 bg-white shadow-[0_18px_55px_rgba(41,37,31,0.06)]">
        <div className="relative aspect-[16/10] bg-beige"><iframe title={`Map showing ${location.name}`} src={location.embedUrl} width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="h-full w-full"/><span className="absolute left-5 top-5 bg-green-deep px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">0{i+1} · Showroom</span></div>
        <div className="p-6 sm:p-8"><div className="flex items-start gap-4"><MapPin className="mt-1 shrink-0 text-gold-deep" size={22}/><div><h3 className="text-2xl text-green-deep">{location.name}</h3><p className="mt-3 max-w-md text-sm leading-7 text-charcoal/70">{location.address}</p><a href={location.mapsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-deep underline decoration-gold underline-offset-4">Get directions <ArrowUpRight size={16}/></a></div></div></div>
      </article>)}</div>
    </Section>
    <Section tone="green"><div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-center"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">We are here to help</p><h2 className="mt-3 text-3xl text-ivory">A question about the gold savings scheme?</h2><p className="mt-3 max-w-2xl text-ivory/70">Read the scheme information or speak with our team before making a decision.</p></div><ButtonLink to="/faq">Explore customer FAQs</ButtonLink></div></Section>
  </>;
}
