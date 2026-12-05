/**
 * Illustrative scheme structures for the public site. Live schemes (names, amounts, durations, purity,
 * versioned terms) are managed by admins and will be loaded from the API in Milestone 3.
 * Every business-specific value below is a [placeholder].
 */
export interface SchemeInfo {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  howItWorks: string[];
  keyTerms: { label: string; value: string }[];
  benefits: string[];
}

export const schemes: SchemeInfo[] = [
  {
    slug: 'fixed-monthly',
    name: 'Fixed Monthly Gold Scheme',
    kind: 'Fixed monthly',
    summary: 'Pay the same amount each month for the scheme duration and build your gold on a predictable schedule.',
    howItWorks: [
      'You choose a scheme with a fixed monthly instalment and a set duration.',
      'Each month has a due date. Every payment is tracked against its instalment, and missed instalments are recorded.',
      'When a payment is confirmed, it is converted into grams at the rate applicable at that moment.',
      'At maturity, your accumulated gold can be used for jewellery purchases.',
    ],
    keyTerms: [
      { label: 'Monthly instalment', value: '[Amount set per scheme]' },
      { label: 'Duration', value: '[Months set per scheme]' },
      { label: 'Gold purity', value: '[22K or 24K, set per scheme]' },
      { label: 'Due date', value: '[Day of month set per scheme]' },
      { label: 'Late payment conditions', value: '[As stated in scheme terms]' },
      { label: 'Maturity conditions', value: '[As stated in scheme terms]' },
    ],
    benefits: ['A clear monthly commitment', 'Due dates and progress visible in your dashboard', 'Every credit recorded with the rate used'],
  },
  {
    slug: 'flexible',
    name: 'Flexible Gold Scheme',
    kind: 'Flexible',
    summary: 'Contribute amounts that suit you, within the limits of the scheme, at a frequency you choose.',
    howItWorks: [
      'You choose a scheme and select how often you plan to contribute.',
      'Each contribution can be a different amount, between the scheme minimum and maximum.',
      'When a payment is confirmed, it is converted into grams at the rate applicable at that moment.',
      'At maturity, your accumulated gold can be used for jewellery purchases.',
    ],
    keyTerms: [
      { label: 'Minimum contribution', value: '[Amount set per scheme]' },
      { label: 'Maximum contribution', value: '[Amount set per scheme]' },
      { label: 'Payment frequency', value: '[Options set per scheme]' },
      { label: 'Duration', value: '[Months set per scheme]' },
      { label: 'Gold purity', value: '[22K or 24K, set per scheme]' },
      { label: 'Maturity conditions', value: '[As stated in scheme terms]' },
    ],
    benefits: ['Contribute what you can, when you can', 'Full payment history in your dashboard', 'Every credit recorded with the rate used'],
  },
];
