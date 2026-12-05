import { useState } from 'react';
import { siteConfig } from '../config/site';
import { formatGrams, formatInrFromPaise, illustrateGoldCredit, parseDecimalToMinor } from '../lib/format';

/**
 * The product's core idea made visible: rupees in, grams out.
 * ILLUSTRATION ONLY. The rate is an example the visitor can edit, never a live gold rate.
 * Defaults mirror the worked example in the product specification.
 */
export function GoldConverter() {
  const [amount, setAmount] = useState('5000');
  const [rate, setRate] = useState('10000');

  const amountPaise = parseDecimalToMinor(amount);
  const ratePaise = parseDecimalToMinor(rate);
  const credit = amountPaise !== null && ratePaise !== null ? illustrateGoldCredit(amountPaise, ratePaise) : null;

  const field =
    'figure mt-1.5 w-full rounded-sm border border-ivory/30 bg-transparent px-3 py-2.5 text-lg text-ivory placeholder:text-ivory/30 focus:border-gold';

  return (
    <div className="rounded-md border-t-4 border-gold bg-charcoal p-6 text-ivory sm:p-8">
      <h2 className="font-serif text-xl text-ivory">See how a contribution becomes gold</h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="amount" className="text-sm text-ivory/70">Contribution (₹)</label>
          <input id="amount" inputMode="decimal" maxLength={10} value={amount} onChange={(e) => setAmount(e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="rate" className="text-sm text-ivory/70">Example rate per gram (₹)</label>
          <input id="rate" inputMode="decimal" maxLength={10} value={rate} onChange={(e) => setRate(e.target.value)} className={field} />
        </div>
      </div>

      <div className="mt-6 border-t border-dashed border-ivory/30 pt-6" aria-live="polite">
        {credit !== null ? (
          <>
            <p className="text-sm text-ivory/70">Gold credited</p>
            <p className="figure font-serif text-6xl leading-none text-gold">
              {formatGrams(credit)}<span className="ml-2 text-2xl text-ivory/70">g</span>
            </p>
            <p className="figure mt-4 text-sm text-ivory/70">
              {formatInrFromPaise(amountPaise!)} ÷ {formatInrFromPaise(ratePaise!)} per gram, truncated to 3 decimals for display.
            </p>
          </>
        ) : (
          <p className="text-ivory/70">Enter an amount and a rate in rupees, for example 5000 and 10000.</p>
        )}
      </div>

      <p className="mt-6 border-t border-dashed border-ivory/30 pt-4 text-xs leading-relaxed text-ivory/60">
        Illustration only. The rate above is an example you can edit, not today's gold rate. Your actual credit uses the
        {' '}{siteConfig.brandName} rate that applies when your payment is confirmed, and is then never recalculated.
      </p>
    </div>
  );
}
