import { Award, Gem, HeartHandshake, Landmark } from 'lucide-react';
import { siteConfig } from '../config/site';
import { PageHeader, Prose, Section } from '../components/Section';
import { usePageTitle } from '../lib/usePageTitle';
import { ButtonLink } from '../components/Button';

const b = siteConfig.brandName;
const values = [
  { icon: Gem, title: 'A love of fine jewellery', text: 'A considered selection of traditional and contemporary designs, guided by an appreciation for detail and craftsmanship.' },
  { icon: HeartHandshake, title: 'Personal service', text: 'A welcoming, personal experience built around helping customers choose jewellery that feels right for their occasion.' },
  { icon: Award, title: 'Quality with care', text: 'Careful attention to quality and presentation, with service shaped by long-standing relationships.' },
  { icon: Landmark, title: 'A family-led legacy', text: 'Founded by P. A. Naidu Garu, with more than three decades of trust, tradition and customer relationships.' },
];

export default function AboutPage() {
  usePageTitle('About | Sri Adhilakshmi Jewellers');
  return (
    <>
      <PageHeader title={`A legacy shaped by trust, tradition and timeless design.`} intro={`${b} brings together more than 30 years of jewellery experience and a personal approach to helping customers mark life's meaningful moments.`} />
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Our story</p><h2 className="mt-4 text-4xl leading-tight text-green-deep sm:text-5xl">Jewellery is more than an ornament. It holds a story.</h2></div>
          <Prose>
            <p>Founded by P. A. Naidu Garu, {b} has grown through a commitment to trust, tradition and a deep appreciation for fine jewellery. For over 30 years, we have welcomed customers looking for pieces that celebrate milestones, honour family traditions and express individual style.</p>
            <p>Our collections bring traditional artistry together with contemporary design. We believe choosing jewellery should feel personal, so we place importance on attentive service, thoughtful guidance and an experience that makes every visit feel welcoming.</p>
            <p>As we bring a digital gold savings experience to our customers, the same values guide the way we present information: clearly, carefully and with your confidence at the centre.</p>
          </Prose>
        </div>
      </Section>
      <Section>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">What guides us</p>
        <h2 className="mt-3 max-w-2xl text-4xl text-green-deep">The values behind every customer relationship.</h2>
        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {values.map(({icon:Icon,title,text},i)=><article key={title} className="border-t border-gold/50 pt-6"><div className="flex items-center justify-between"><Icon className="text-gold-deep" size={26}/><span className="figure font-serif text-2xl text-gold-deep">0{i+1}</span></div><h3 className="mt-5 text-2xl text-green-deep">{title}</h3><p className="mt-3 max-w-md text-charcoal/70">{text}</p></article>)}
        </div>
      </Section>
      <Section tone="green">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">A thoughtful way to save</p><h2 className="mt-3 text-4xl text-ivory">A digital view of your gold savings.</h2><p className="mt-4 max-w-2xl text-ivory/75">Explore the proposed gold savings experience: clear scheme information, recorded contributions and a view of the gold credits associated with your account.</p></div><ButtonLink to="/schemes">Explore the schemes</ButtonLink></div>
      </Section>
      <Section tone="white">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Come and meet us</p><h2 className="mt-3 text-4xl text-green-deep">We look forward to welcoming you.</h2></div><div className="grid gap-6 sm:grid-cols-2">{siteConfig.contact.locations.map(l=><div key={l.name} className="border-l-2 border-gold pl-5"><h3 className="text-xl text-green-deep">{l.name}</h3><p className="mt-2 text-sm leading-7 text-charcoal/70">{l.address}</p><a className="mt-3 inline-block text-sm font-semibold text-gold-deep underline underline-offset-4" href={l.mapsUrl} target="_blank" rel="noreferrer">Get directions ↗</a></div>)}</div></div>
        <div className="mt-10"><ButtonLink to="/contact" variant="secondary">Contact our team</ButtonLink></div>
      </Section>
    </>
  );
}
