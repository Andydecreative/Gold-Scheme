import type { ReactNode } from 'react';
import { Container } from './Layout';

const tones = { ivory: 'bg-ivory', white: 'bg-white', charcoal: 'bg-charcoal text-ivory' } as const;

export function Section({ tone = 'ivory', id, children }: { tone?: keyof typeof tones; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-24`}>
      <Container>{children}</Container>
    </section>
  );
}

export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="border-b border-beige bg-white">
      <Container className="py-14 sm:py-20">
        <h1 className="max-w-3xl text-4xl leading-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-charcoal/75">{intro}</p>}
      </Container>
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-2xl space-y-5 text-charcoal/85 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:text-charcoal [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      {children}
    </div>
  );
}
