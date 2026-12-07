import { ArrowLeft, CircleUserRound, Coins, FileText, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../lib/usePageTitle';
import { Container } from '../components/Layout';

const sampleActivity = [
  { month: 'November 2026', amount: '₹5,000', gold: '0.052 g', status: 'Sample entry' },
  { month: 'October 2026', amount: '₹5,000', gold: '0.051 g', status: 'Sample entry' },
  { month: 'September 2026', amount: '₹5,000', gold: '0.050 g', status: 'Sample entry' },
];

export default function DemoCustomerPage() {
  usePageTitle('Demo customer account', { noindex: true });
  return (
    <div className="bg-ivory py-12 sm:py-16">
      <Container>
        <Link to="/login" className="inline-flex items-center gap-2 text-sm text-green hover:text-gold-deep">
          <ArrowLeft size={16} /> Back to customer login
        </Link>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">Customer portal preview</p>
            <h1 className="mt-2 text-4xl text-green-deep sm:text-5xl">Welcome, Demo Customer</h1>
            <p className="mt-3 text-charcoal/65">A sample view of how a customer account could look.</p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/50 bg-white px-4 py-2 text-sm text-green-deep">
            <ShieldCheck size={16} /> Read-only demo
          </span>
        </div>

        <div className="mt-8 flex gap-3 border border-gold/40 bg-white p-4 text-sm leading-6 text-charcoal/75">
          <ShieldCheck className="mt-0.5 shrink-0 text-gold-deep" size={19} />
          <p><strong className="text-green-deep">Demonstration only.</strong> All details and figures on this page are fictional examples. This public preview does not sign you in, connect to a customer record, accept payments, or save information.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <section className="rounded-sm bg-green-deep p-6 text-ivory md:col-span-2">
            <div className="flex items-center gap-3 text-sm text-ivory/70"><Coins size={18} className="text-gold" /> Sample gold balance</div>
            <p className="mt-5 font-serif text-5xl tracking-tight">0.153 <span className="text-2xl text-gold">g</span></p>
            <p className="mt-2 text-sm text-ivory/65">Illustrative 22K gold accumulation · not a live balance</p>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-ivory/15 pt-5">
              <div><p className="text-xs text-ivory/60">Sample scheme</p><p className="mt-1 font-medium">Monthly Gold</p></div>
              <div><p className="text-xs text-ivory/60">Account reference</p><p className="mt-1 font-medium">DEMO-0001</p></div>
            </div>
          </section>

          <section className="rounded-sm border border-beige bg-white p-6">
            <div className="flex items-center gap-3 text-sm text-charcoal/60"><CircleUserRound size={18} /> Sample profile</div>
            <h2 className="mt-5 text-2xl text-green-deep">Demo Customer</h2>
            <p className="mt-2 text-sm text-charcoal/65">Mobile: +91 9XXXXXX999</p>
            <p className="mt-5 border-t border-beige pt-4 text-xs leading-5 text-charcoal/55">Fictional profile created for website demonstration.</p>
          </section>
        </div>

        <section className="mt-8 rounded-sm border border-beige bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm text-charcoal/60"><FileText size={17} /> Sample contribution history</p>
              <h2 className="mt-2 text-2xl text-green-deep">Recent activity</h2>
            </div>
            <span className="text-xs text-charcoal/50">Illustrative entries only</span>
          </div>
          <div className="mt-6 divide-y divide-beige">
            {sampleActivity.map((item) => (
              <div key={item.month} className="grid gap-2 py-4 sm:grid-cols-[1.4fr_1fr_1fr_auto] sm:items-center">
                <p className="font-medium text-charcoal">{item.month}</p>
                <p className="text-sm text-charcoal/70">Contribution: {item.amount}</p>
                <p className="text-sm text-charcoal/70">Sample gold: {item.gold}</p>
                <span className="w-fit rounded-full bg-beige/60 px-3 py-1 text-xs text-charcoal/65">{item.status}</span>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-center text-sm text-charcoal/65">
          Ready to learn about the scheme? <Link to="/schemes" className="font-medium text-gold-deep underline underline-offset-4">Explore gold savings schemes</Link>.
        </p>
      </Container>
    </div>
  );
}
