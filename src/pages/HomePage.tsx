import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, CreditCard, Gem, IdCard, Scale } from 'lucide-react';
import { siteConfig } from '../config/site';
import { schemes } from '../data/schemes';
import { faqs } from '../data/faq';
import { usePageTitle } from '../lib/usePageTitle';
import { ButtonLink } from '../components/Button';
import { Container } from '../components/Layout';
import { Section } from '../components/Section';
import { GoldConverter } from '../components/GoldConverter';
import { Editable } from '../components/Editable';
import { FaqList } from './FaqPage';
import { steps } from './HowItWorksPage';

const b = siteConfig.brandName;

const benefits = [
  { icon: Scale, title: 'Rupees in, grams out', text: 'Contribute in rupees. Each confirmed payment is converted to grams at the rate that applies at that moment.' },
  { icon: BookOpenCheck, title: 'A ledger you can check', text: 'Every credit is recorded with the rate used. Your balance is the sum of those entries, and past entries are never rewritten.' },
  { icon: CreditCard, title: 'Pay online or at the store', text: 'UPI, cards and net banking online, or cash, bank transfer and UPI at the store, recorded by our staff.' },
  { icon: IdCard, title: 'Digital membership card', text: 'Your membership card with a QR code lives in your account, ready to show at the store.' },
  { icon: Gem, title: `Redeem for jewellery at ${b}`, text: 'Your accumulated gold is used towards jewellery purchases. Cash redemption is not offered.' },
];

export default function HomePage() {
  usePageTitle();
  return (
    <>
      {/* Hero */}
      <section className="bg-ivory">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
          <div>
            <h1 className="text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              Save in rupees.<br />Hold it in grams.
            </h1>
            <p className="mt-7 max-w-xl text-lg text-charcoal/75">
              Join a gold savings scheme at {b} and contribute at your own pace. Every payment becomes recorded grams of
              22K or 24K gold, ready to use towards jewellery.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink to="/schemes">Explore gold schemes</ButtonLink>
              <ButtonLink to="/login" variant="secondary">Customer login</ButtonLink>
            </div>
          </div>
          <GoldConverter />
        </Container>
      </section>

      {/* Introduction */}
      <Section tone="white">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-3xl sm:text-4xl">About {b}</h2>
          <div className="max-w-2xl space-y-4 text-charcoal/80">
            <p>Founded by P. A. Naidu Garu, {b} brings over 30 years of trust, tradition and a passion for fine jewellery craftsmanship. Discover traditional and contemporary designs, thoughtful quality and personalised service, alongside a convenient way to follow your gold savings contributions and recorded gold credits.</p>
            <p>
              This platform lets {b} customers join gold savings schemes, pay securely, and see their gold balance and
              payment history at any time. <Link to="/about" className="text-gold-deep underline underline-offset-4">Read more about {b}</Link>
            </p>
          </div>
        </div>
      </Section>

      {/* Featured schemes: a split layout, not a card grid */}
      <Section>
        <h2 className="text-3xl sm:text-4xl">Two ways to save</h2>
        <div className="mt-10 grid gap-0 md:grid-cols-2 md:divide-x md:divide-beige">
          {schemes.map((s, i) => (
            <article key={s.slug} className={`py-8 md:py-2 ${i === 0 ? 'md:pr-12' : 'md:pl-12'} ${i === 1 ? 'border-t border-beige md:border-t-0' : ''}`}>
              <h3 className="text-2xl">{s.name}</h3>
              <p className="mt-3 text-charcoal/75">{s.summary}</p>
              <dl className="mt-6 divide-y divide-beige border-y border-beige text-[0.95rem]">
                {s.keyTerms.slice(0, 3).map((t) => (
                  <div key={t.label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-charcoal/65">{t.label}</dt>
                    <dd className="text-right"><Editable value={t.value} /></dd>
                  </div>
                ))}
              </dl>
              <Link to={`/schemes/${s.slug}`} className="mt-6 inline-flex items-center gap-2 font-medium text-gold-deep underline-offset-4 hover:underline">
                View scheme details <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section tone="white">
        <h2 className="max-w-xl text-3xl sm:text-4xl">Built so you can see where every gram came from</h2>
        <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-1 shrink-0 text-gold-deep" size={24} aria-hidden="true" />
              <div>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-1.5 text-charcoal/75">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* How it works (a true sequence) */}
      <Section>
        <h2 className="text-3xl sm:text-4xl">How it works</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-gold pt-4">
              <span className="figure font-serif text-3xl text-gold-deep">{i + 1}</span>
              <h3 className="mt-2 text-lg">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] text-charcoal/75">{s.short}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10"><ButtonLink to="/how-it-works" variant="secondary">See the full process</ButtonLink></p>
      </Section>

      {/* 22K / 24K */}
      <Section tone="white">
        <h2 className="text-3xl sm:text-4xl">Choose 22K or 24K</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-serif text-4xl text-gold-deep">22K</h3>
            <p className="mt-3 text-charcoal/75">Gold alloyed with other metals, commonly used for jewellery. Schemes in 22K accumulate 22K gold.</p>
          </div>
          <div>
            <h3 className="font-serif text-4xl text-gold-deep">24K</h3>
            <p className="mt-3 text-charcoal/75">The purest form of gold. Schemes in 24K accumulate 24K gold.</p>
          </div>
        </div>
        <p className="mt-8 max-w-2xl text-charcoal/75">
          Your 22K and 24K balances are tracked separately and are never combined or converted automatically.
        </p>
      </Section>

      {/* Login CTA */}
      <Section tone="charcoal">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl text-ivory sm:text-4xl">Already a member?</h2>
            <p className="mt-3 max-w-xl text-ivory/75">Log in with your mobile number to see your gold balance, upcoming instalments and receipts.</p>
          </div>
          <ButtonLink to="/login">Customer login</ButtonLink>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Common questions</h2>
            <p className="mt-4"><Link to="/faq" className="font-medium text-gold-deep underline underline-offset-4">See all questions</Link></p>
          </div>
          <FaqList items={faqs.slice(0, 5)} />
        </div>
      </Section>

      {/* Contact */}
      <Section tone="white">
        <h2 className="text-3xl sm:text-4xl">Visit or contact us</h2>
        <dl className="mt-8 grid gap-6 text-charcoal/80 sm:grid-cols-2 lg:grid-cols-3">
          <div><dt className="text-sm text-charcoal/60">Phone</dt><dd className="mt-1"><a className="underline decoration-beige underline-offset-4 hover:text-gold-deep" href={`tel:${siteConfig.contact.phoneTel}`}>{siteConfig.contact.phone}</a></dd></div>
          <div><dt className="text-sm text-charcoal/60">WhatsApp</dt><dd className="mt-1"><a className="underline decoration-beige underline-offset-4 hover:text-gold-deep" href={siteConfig.contact.whatsappUrl} target="_blank" rel="noreferrer">Chat with us · {siteConfig.contact.whatsappDisplay}</a></dd></div>
          <div><dt className="text-sm text-charcoal/60">Showroom address</dt><dd className="mt-1">{siteConfig.contact.address}<a className="mt-2 inline-block text-gold-deep underline underline-offset-4" href={siteConfig.contact.mapsUrl} target="_blank" rel="noreferrer">Get directions on Google Maps</a></dd></div>
          <div><dt className="text-sm text-charcoal/60">Email</dt><dd className="mt-1"><Editable value={siteConfig.contact.email} /></dd></div>
          <div><dt className="text-sm text-charcoal/60">Hours</dt><dd className="mt-1"><Editable value={siteConfig.contact.hours} /></dd></div>
        </dl>
      </Section>
    </>
  );
}
