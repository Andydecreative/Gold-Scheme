import { describe, expect, it } from 'vitest';
import { formatGrams, formatInrFromPaise, illustrateGoldCredit, parseDecimalToMinor } from './format';

describe('gold illustration maths', () => {
  it('matches the specification example: ₹5,000 at ₹10,000/g = 0.500 g', () => {
    const credit = illustrateGoldCredit(parseDecimalToMinor('5000')!, parseDecimalToMinor('10000')!);
    expect(credit).toBe(500_000n);
    expect(formatGrams(credit!)).toBe('0.500');
  });
  it('floors instead of rounding up', () => {
    // ₹1 at ₹3/g = 0.333333... g -> 333333 ug
    expect(illustrateGoldCredit(100n, 300n)).toBe(333_333n);
    expect(formatGrams(333_333n)).toBe('0.333');
    expect(formatGrams(999_999n)).toBe('0.999');
  });
  it('has no floating-point drift', () => {
    expect(parseDecimalToMinor('0.1')).toBe(10n);
    expect(parseDecimalToMinor('19999.99')).toBe(1_999_999n);
  });
  it('rejects invalid input', () => {
    for (const bad of ['', 'abc', '-5', '1.234', '1e3', '1.']) expect(parseDecimalToMinor(bad)).toBeNull();
    expect(illustrateGoldCredit(0n, 100n)).toBeNull();
    expect(illustrateGoldCredit(100n, 0n)).toBeNull();
  });
  it('formats INR with Indian grouping', () => {
    expect(formatInrFromPaise(500_000n)).toBe('₹5,000');
    expect(formatInrFromPaise(12_345_650n)).toBe('₹1,23,456.50');
    expect(formatInrFromPaise(99_900n)).toBe('₹999');
  });
});
