import type { ReactNode } from 'react';
import { Container } from './Layout';
import { ScrollReveal } from './ScrollReveal';

const tones = { ivory: 'bg-ivory', white: 'bg-white', green: 'bg-green-deep text-ivory', charcoal: 'bg-green-deep text-ivory' } as const;
export function Section({ tone = 'ivory', id, children }: { tone?: keyof typeof tones; id?: string; children: ReactNode }) {
  return <section id={id} className={`${tones[tone]} py-16 sm:py-24`}><Container><ScrollReveal>{children}</ScrollReveal></Container></section>;
}
export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-gold/30 bg-green-deep text-ivory">
      <div aria-hidden="true" className="absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full border border-gold/20" />
      <div aria-hidden="true" className="absolute -right-8 -top-16 h-[20rem] w-[20rem] rounded-full border border-gold/15" />
      <Container className="relative py-16 sm:py-24">
        <p className="mb-5 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold"><span className="h-px w-8 bg-gold" /> Sri Adhilakshmi Jewellers</p>
        <h1 className="max-w-4xl text-4xl leading-[1.08] text-ivory sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-base leading-8 text-ivory/75 sm:text-lg">{intro}</p>}
      </Container>
    </section>
  );
}
export function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-3xl space-y-5 text-charcoal/80 [&_h2]:mt-12 [&_h2]:text-3xl [&_h2]:text-green-deep [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:text-charcoal [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_p]:leading-8">{children}</div>;
}
