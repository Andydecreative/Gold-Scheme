import { Link } from 'react-router-dom';
import {
  ArrowRight, BadgeCheck, CalendarDays, Coins,
  Gem, ShieldCheck, Sparkles, Wallet,
} from 'lucide-react';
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
const heroImage = 'https://images.unsplash.com/flagged/photo-1570055349452-29232699cc63?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=85&w=2200';

const highlights = [
  { icon: Coins, title: 'Save in rupees', text: 'Choose a contribution that suits your selected scheme.' },
  { icon: Gem, title: 'Track in grams', text: 'See gold credits recorded against the approved rate for each payment.' },
  { icon: ShieldCheck, title: 'Know your balance', text: 'Review your contribution history and gold ledger in one place.' },
  { icon: Wallet, title: 'Use towards jewellery', text: 'Your accumulated gold can be used for jewellery purchases at our showrooms.' },
];

const pathways = [
  { icon: CalendarDays, title: 'Monthly Gold', text: 'A structured contribution journey with a clear monthly rhythm.', to: '/schemes' },
  { icon: Sparkles, title: 'Flexi Gold', text: 'A flexible way to contribute in line with your own plans.', to: '/schemes' },
  { icon: Gem, title: '22K Gold', text: 'A dedicated balance for jewellery-grade 22K gold.', to: '/schemes' },
  { icon: BadgeCheck, title: '24K Gold', text: 'A separate balance for 24K gold accumulation.', to: '/schemes' },
];

export default function HomePage() {
  usePageTitle();
  return (
    <>
      <div className="bg-green-deep text-center text-xs tracking-[0.14em] text-ivory/90 sm:text-sm">
        <Container className="py-2.5">A LEGACY OF TRUST · A THOUGHTFUL WAY TO SAVE IN GOLD</Container>
      </div>

      {/* Immersive campaign hero */}
      <section className="relative isolate overflow-hidden bg-green-deep text-ivory">
        <div className="absolute inset-0 -z-20">
          <img src={heroImage} alt="Traditional Indian gold jewellery worn for a celebration" className="h-full w-full object-cover object-center opacity-45" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-deep via-green-deep/90 to-green-deep/30" />
        <Container className="grid min-h-[590px] items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="max-w-2xl motion-enter">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-gold">Sri Adhilakshmi Jewellers · Gold Savings Scheme</p>
            <h1 className="font-serif text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">A little saved today.<br /><span className="text-gold">A golden tomorrow.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-ivory/85 sm:text-lg">Make your plans for gold feel closer. Choose a savings scheme, contribute in rupees and follow every confirmed gold credit in grams.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink to="/schemes">Discover our schemes</ButtonLink>
              <ButtonLink to="/how-it-works" variant="onDark">How it works</ButtonLink>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-ivory/25 pt-6 text-sm text-ivory/80">
              <span className="inline-flex items-center gap-2"><BadgeCheck size={16} className="text-gold" /> Over 30 years of trust</span>
              <span className="inline-flex items-center gap-2"><Gem size={16} className="text-gold" /> 22K & 24K options</span>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md motion-enter-delay lg:ml-auto">
            <div className="border border-gold/50 bg-green-deep/85 p-5 shadow-2xl backdrop-blur-sm sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Plan your gold savings</p>
              <h2 className="mt-3 font-serif text-3xl text-ivory">See what your contribution could mean.</h2>
              <p className="mt-3 text-sm leading-6 text-ivory/70">Use our illustrative calculator to explore how rupee contributions translate into gold at a sample rate.</p>
              <div className="mt-6 rounded-sm bg-ivory p-4 text-charcoal"><GoldConverter /></div>
              <p className="mt-3 text-[11px] leading-5 text-ivory/60">Illustrative only. Actual gold credits use the approved rate applicable to each confirmed payment.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Quick discovery strip */}
      <section className="border-b border-beige bg-ivory">
        <Container className="grid grid-cols-2 gap-0 py-5 sm:grid-cols-4">
          {pathways.map(({ icon: Icon, title, text, to }, i) => (
            <Link key={title} to={to} className={`group flex items-center gap-3 px-3 py-4 transition-colors hover:bg-white sm:px-5 ${i > 1 ? 'border-t border-beige sm:border-t-0' : ''} ${i % 2 ? 'border-l border-beige sm:border-l' : ''} ${i === 2 ? 'sm:border-l' : ''}`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-deep"><Icon size={21}/></span>
              <span><span className="block font-serif text-lg text-green-deep">{title}</span><span className="mt-1 hidden text-xs leading-5 text-charcoal/60 sm:block">{text}</span></span>
              <ArrowRight size={15} className="ml-auto shrink-0 text-gold-deep transition-transform group-hover:translate-x-1"/>
            </Link>
          ))}
        </Container>
      </section>

      {/* Brand introduction */}
      <Section tone="white">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">A name built on trust</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-green-deep sm:text-5xl">Tradition you treasure.<br />A simpler way to plan for gold.</h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-charcoal/70">Founded by P. A. Naidu Garu, {b} brings over 30 years of trust, craftsmanship and personalised service. Our gold savings experience brings that heritage into a convenient digital journey—so you can follow your contributions and recorded gold credits with clarity.</p>
          <Link to="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold-deep underline underline-offset-4">Discover our story <ArrowRight size={16}/></Link>
        </div>
      </Section>

      {/* Scheme discovery */}
      <Section>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Find your way to save</p><h2 className="mt-3 font-serif text-4xl text-green-deep sm:text-5xl">Choose your gold journey</h2></div>
          <Link to="/schemes" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-deep underline underline-offset-4">Compare all schemes <ArrowRight size={16}/></Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {schemes.map((s, i) => (
            <article key={s.slug} className="group relative overflow-hidden border border-beige bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
              <div className="absolute right-0 top-0 h-36 w-36 translate-x-1/3 -translate-y-1/3 rounded-full border border-gold/30 transition-transform duration-500 group-hover:scale-125"/>
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">0{i+1} · Gold savings scheme</p>
                <h3 className="mt-4 font-serif text-3xl text-green-deep">{s.name}</h3>
                <p className="mt-3 max-w-lg leading-7 text-charcoal/70">{s.summary}</p>
                <dl className="mt-7 divide-y divide-beige border-y border-beige text-sm">
                  {s.keyTerms.slice(0, 3).map(t => <div key={t.label} className="flex justify-between gap-4 py-3"><dt className="text-charcoal/60">{t.label}</dt><dd className="text-right font-medium text-charcoal"><Editable value={t.value}/></dd></div>)}
                </dl>
                <Link to={`/schemes/${s.slug}`} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-green-deep underline decoration-gold underline-offset-4">Explore this scheme <ArrowRight size={16}/></Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* The value proposition */}
      <Section tone="green">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.23em] text-gold">The Adhilakshmi experience</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-ivory sm:text-5xl">Every gram has a story. Know yours.</h2>
            <p className="mt-5 leading-8 text-ivory/70">A clear record of your confirmed payments and gold credits helps you follow your savings journey, one contribution at a time.</p>
            <div className="mt-8"><ButtonLink to="/how-it-works" variant="onDark">Explore how it works</ButtonLink></div>
          </div>
          <div className="grid gap-px bg-gold/25 sm:grid-cols-2">
            {highlights.map(({icon:Icon,title,text})=><div key={title} className="bg-green-deep p-7 sm:p-8"><span className="text-gold"><Icon size={27}/></span><p className="mt-5 font-serif text-2xl text-ivory">{title}</p><p className="mt-2 text-sm leading-6 text-ivory/65">{text}</p></div>)}
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section tone="white">
        <div className="text-center"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">A simple, guided process</p><h2 className="mt-3 font-serif text-4xl text-green-deep sm:text-5xl">Your journey, step by step</h2></div>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s,i)=><li key={s.title} className="relative border-t border-gold/60 pt-5"><span className="font-serif text-4xl text-gold-deep/70">0{i+1}</span><h3 className="mt-4 font-serif text-xl text-green-deep">{s.title}</h3><p className="mt-2 text-sm leading-6 text-charcoal/65">{s.short}</p></li>)}
        </ol>
        <div className="mt-10 text-center"><ButtonLink to="/how-it-works" variant="secondary">View the full process</ButtonLink></div>
      </Section>

      {/* Calculator feature */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">A little planning goes a long way</p><h2 className="mt-3 font-serif text-4xl text-green-deep sm:text-5xl">Explore your gold contribution.</h2><p className="mt-5 max-w-lg leading-8 text-charcoal/70">Try different contribution amounts and sample gold rates to understand the calculation. Your actual gold credit is determined by the approved rate when your payment is confirmed.</p><p className="mt-5 text-sm text-charcoal/55">22K and 24K balances are maintained separately.</p><Link to="/schemes" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold-deep underline underline-offset-4">Find a scheme <ArrowRight size={16}/></Link></div>
          <div className="border border-beige bg-white p-5 shadow-lg sm:p-8"><GoldConverter/></div>
        </div>
      </Section>

      {/* Assurance and store experience */}
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[340px] overflow-hidden bg-green-deep p-8 sm:p-12">
            <div className="absolute -right-14 -top-14 h-72 w-72 rounded-full border border-gold/35"/><div className="absolute -right-5 -top-5 h-52 w-52 rounded-full border border-gold/25"/>
            <div className="relative flex h-full min-h-[260px] flex-col justify-end"><p className="text-xs uppercase tracking-[0.25em] text-gold">The promise of our name</p><h2 className="mt-4 max-w-md font-serif text-4xl leading-tight text-ivory sm:text-5xl">Trust is built in every detail.</h2><p className="mt-5 max-w-md text-sm leading-7 text-ivory/70">Thoughtful service, clear information and a long-standing commitment to quality.</p></div>
          </div>
          <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Visit us in person</p><h2 className="mt-3 font-serif text-4xl text-green-deep sm:text-5xl">A warm welcome awaits.</h2><p className="mt-5 leading-8 text-charcoal/70">Speak with our team at either showroom. We’ll help you understand the available schemes and the approved terms before you enrol.</p><div className="mt-7 space-y-5">{siteConfig.contact.locations.map(loc=><div key={loc.name} className="border-l-2 border-gold pl-5"><h3 className="font-serif text-xl text-green-deep">{loc.name}</h3><p className="mt-1 text-sm leading-6 text-charcoal/65">{loc.address}</p><a href={loc.mapsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-gold-deep underline underline-offset-4">Get directions</a></div>)}</div><Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-green-deep underline decoration-gold underline-offset-4">Contact our team <ArrowRight size={16}/></Link></div>
        </div>
      </Section>

      {/* FAQs */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
          <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Here to help</p><h2 className="mt-3 font-serif text-4xl text-green-deep">Questions, answered.</h2><p className="mt-4 text-sm leading-7 text-charcoal/65">Find clear answers about contributions, gold credits, scheme terms and using your balance.</p><Link to="/faq" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-deep underline underline-offset-4">Visit our FAQs <ArrowRight size={16}/></Link></div>
          <FaqList items={faqs.slice(0,5)}/>
        </div>
      </Section>

      {/* Member CTA */}
      <section className="bg-green-deep py-16 text-ivory sm:py-20">
        <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Your gold journey continues</p><h2 className="mt-3 font-serif text-4xl sm:text-5xl">Already a member?</h2><p className="mt-4 max-w-xl text-sm leading-7 text-ivory/70">Sign in to review your account, gold balance and contribution history.</p></div>
          <ButtonLink to="/login">Customer login <ArrowRight size={16}/></ButtonLink>
        </Container>
      </section>
    </>
  );
}
