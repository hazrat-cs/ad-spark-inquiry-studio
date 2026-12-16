export type TermId = "monthly" | "3-months" | "6-months";

export type Term = {
  id: TermId;
  label: string;
  months: number;
  unit: string;
  cta: string;
  descriptionSuffix: string;
  note: string;
};

export type Plan = {
  name: string;
  channels: string[];
  focus: string;
  /** Total fee in US dollars for each term. */
  prices: Record<TermId, number>;
  items: string[];
};

export const AD_SPEND_NOTE = "Covers up to $6,000/mo in ad spend per channel.";

export const terms: Term[] = [
  {
    id: "monthly",
    label: "Monthly",
    months: 1,
    unit: "month",
    cta: "Discuss",
    descriptionSuffix: "",
    note: "Billed monthly.",
  },
  {
    id: "3-months",
    label: "3 Months",
    months: 3,
    unit: "3 months",
    cta: "Choose 3 months",
    descriptionSuffix: "Three months of management.",
    note: "One total fee for all three months.",
  },
  {
    id: "6-months",
    label: "6 Months",
    months: 6,
    unit: "6 months",
    cta: "Choose 6 months",
    descriptionSuffix: "Six months of management.",
    note: "One total fee for all six months.",
  },
];

export function isTermId(value: unknown): value is TermId {
  return terms.some((term) => term.id === value);
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 })}`;
}

/** Price for a plan on a term, with the saving against paying monthly for the same period. */
export function planQuote(plan: Plan, term: Term) {
  const price = plan.prices[term.id];
  const was = plan.prices.monthly * term.months;
  return { price, was, save: was - price, perMonth: price / term.months };
}

export const audit = {
  name: "Free Account Review",
  price: "Free",
  priceNote: "one-time",
  description:
    "A clear view of what to fix, what to test, and where to go next — the starting point for every engagement.",
  items: [
    "Review of your current Google Ads account (or goals if starting fresh)",
    "Conversion tracking and measurement check",
    "Written findings with prioritized recommendations",
    "A practical 30-day action plan",
  ],
};

export const plans: Plan[] = [
  {
    name: "Essentials",
    channels: ["Meta", "TikTok", "Google"],
    focus: "One channel of your choice: Meta, TikTok or Google.",
    prices: { monthly: 800, "3-months": 2300, "6-months": 4500 },
    items: [
      "Choose Meta, TikTok or Google",
      "Campaign strategy and management",
      "AI static and video creatives",
      "Creative concepts and format variations",
      "Tracking setup and measurement review",
      "Weekly performance reporting",
    ],
  },
  {
    name: "Growth",
    channels: ["Meta", "TikTok", "Google"],
    focus: "Two channels of your choice, with coordinated management and creative.",
    prices: { monthly: 1550, "3-months": 4400, "6-months": 8600 },
    items: [
      "Choose any two: Meta, TikTok or Google",
      "Campaign strategy and management",
      "AI static and video creatives",
      "Cross-channel budget and testing plan",
      "Tracking setup and conversion event review",
      "Weekly performance reporting",
    ],
  },
  {
    name: "Full-Funnel Growth",
    channels: ["Meta", "TikTok", "Google"],
    focus: "Meta, TikTok and Google ads managed together, with creative and tracking included.",
    prices: { monthly: 2300, "3-months": 6400, "6-months": 12600 },
    items: [
      "Meta, TikTok and Google management",
      "Campaign strategy and management",
      "AI static and video creatives",
      "Three-channel budget and testing plan",
      "Tracking setup and conversion event review",
      "Weekly performance reporting",
    ],
  },
];

export const pricingFaqs = [
  {
    question: "How much do you charge?",
    answer:
      "Essentials is $800 a month, Growth is $1,550 a month and Full-Funnel Growth is $2,300 a month. Choosing a 3-month or 6-month term lowers the total. Each plan covers up to $6,000 a month in ad spend per channel.",
  },
  {
    question: "Is ad spend included in the fee?",
    answer:
      "No. The management fee and the advertising budget are separate. Ad spend is paid directly to the advertising platforms, and any third-party tool costs are agreed before work begins.",
  },
  {
    question: "Which plan should I choose?",
    answer:
      "Essentials covers one channel of your choice — Meta, TikTok or Google. Growth covers any two, managed together. Full-Funnel Growth covers all three with creative and tracking included.",
  },
  {
    question: "Do plans have a long-term lock-in?",
    answer:
      "The monthly option is billed month to month. The 3-month and 6-month options are one total fee for the whole term, at a lower price than paying monthly. The final scope and payment terms are confirmed before work begins.",
  },
  {
    question: "Are results guaranteed?",
    answer:
      "No. Results depend on your offer, market, budget, website and many other factors. Our portfolio shows historical account snapshots, not promises of future performance.",
  },
];
