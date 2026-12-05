/**
 * Display + illustration helpers. All arithmetic uses BigInt integers: paise for money, micrograms for gold.
 * NOTE: these power the public-site illustration only. The authoritative gold calculation engine lives on
 * the backend (Milestone 5) and is the only code allowed to credit gold.
 */
export const MICROGRAMS_PER_GRAM = 1_000_000n;

/** Parse "5000", "5,000" or "5000.50" into integer minor units without floating point. Returns null if invalid. */
export function parseDecimalToMinor(input: string, scale = 2): bigint | null {
  const s = input.trim().replace(/,/g, '');
  if (!/^\d+(\.\d+)?$/.test(s)) return null;
  const [whole, frac = ''] = s.split('.');
  if (frac.length > scale) return null;
  return BigInt(whole + frac.padEnd(scale, '0'));
}

/** Format paise as ₹ with Indian digit grouping (₹1,23,456.50). */
export function formatInrFromPaise(paise: bigint): string {
  const rupees = paise / 100n;
  const remainder = paise % 100n;
  const digits = rupees.toString();
  const last3 = digits.slice(-3);
  const rest = digits.slice(0, -3);
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${last3}` : last3;
  return `₹${grouped}${remainder === 0n ? '' : `.${remainder.toString().padStart(2, '0')}`}`;
}

/** Format micrograms as grams, truncated (never rounded up) to 3 decimals: 500000 -> "0.500". */
export function formatGrams(micrograms: bigint): string {
  const whole = micrograms / MICROGRAMS_PER_GRAM;
  const frac = (micrograms % MICROGRAMS_PER_GRAM) / 1000n;
  return `${whole}.${frac.toString().padStart(3, '0')}`;
}

/** Illustrative credit: floor(paise * 1,000,000 / ratePaisePerGram). Same rule the database enforces. */
export function illustrateGoldCredit(amountPaise: bigint, ratePaisePerGram: bigint): bigint | null {
  if (amountPaise <= 0n || ratePaisePerGram <= 0n) return null;
  return (amountPaise * MICROGRAMS_PER_GRAM) / ratePaisePerGram;
}
