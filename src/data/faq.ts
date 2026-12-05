import { siteConfig } from '../config/site';

const b = siteConfig.brandName;

export interface FaqItem { question: string; answer: string }

/** Answers describe how the platform works. Business-specific rules are deliberately deferred to scheme terms. */
export const faqs: FaqItem[] = [
  {
    question: 'How does gold saving work?',
    answer: `You contribute rupees to a scheme. Each confirmed payment is converted into grams of gold at the rate applicable at that moment, and the grams are recorded in your gold ledger. Your balance is always the sum of those recorded entries.`,
  },
  {
    question: 'Which gold rate is used for my payment?',
    answer: `For online payments, the rate applicable when the payment gateway confirms your payment. For payments made at the store, the rate applicable when ${b} approves the payment record. Once a payment is credited, its rate is never recalculated.`,
  },
  {
    question: 'What is the difference between 22K and 24K schemes?',
    answer: `Each scheme is in either 22K or 24K gold. Your 22K and 24K balances are kept separately and are not automatically combined or converted. 24K is the purest form of gold; 22K is gold alloyed with other metals and is commonly used for jewellery.`,
  },
  {
    question: 'Can I withdraw my savings as cash?',
    answer: `No. Gold saved with ${b} is used to purchase jewellery at ${b}. Cash redemption is not offered.`,
  },
  {
    question: 'How do I pay?',
    answer: `Online with UPI, debit or credit card, or net banking through Razorpay. You can also pay at the store by cash, bank transfer or UPI; the payment is recorded by our staff and credited once approved.`,
  },
  {
    question: 'What if I miss an instalment?',
    answer: `Fixed monthly schemes track every due date and any missed instalment. The conditions for late or missed payments are set in each scheme's terms, which you can read before you enrol.`,
  },
  {
    question: 'Can scheme terms change after I join?',
    answer: `Scheme terms are versioned. Your enrolment keeps the exact version you accepted, even if ${b} publishes a newer version later.`,
  },
  {
    question: 'How are making charges and GST handled when I buy jewellery?',
    answer: `They follow ${b}'s approved rules at the time of purchase. [Details to be confirmed by ${b} before launch.]`,
  },
  {
    question: 'What personal information do I need to provide?',
    answer: `Registration uses basic details: your name, mobile number, date of birth and address, with email and a photo optional. See the Privacy Policy for how this information is handled.`,
  },
];
