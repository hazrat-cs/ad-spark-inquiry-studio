export type Plan = {
  name: string;
  channels: string[];
  focus: string;
  price: string;
  priceNote: string;
  items: string[];
  googleHighlight?: boolean;
};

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
    name: "Google Ads Launch",
    channels: ["Google"],
    focus:
      "One channel, done properly. Best for businesses starting with high-intent search traffic.",
    price: "Fee on request",
    priceNote: "confirmed in your proposal",
    googleHighlight: true,
    items: [
      "Search campaign strategy, setup and management",
      "Keyword research and account structure",
      "Ad copy writing and testing",
      "Conversion tracking setup and validation",
      "Smart Bidding and budget pacing",
      "Monthly performance reporting",
    ],
  },
  {
    name: "Google Ads Growth",
    channels: ["Google"],
    focus: "For businesses ready to expand beyond search into Shopping and Performance Max.",
    price: "Fee on request",
    priceNote: "confirmed in your proposal",
    googleHighlight: true,
    items: [
      "Everything in Google Ads Launch",
      "Shopping and Merchant Center optimization",
      "Performance Max with audience signals",
      "Remarketing and audience building",
      "Landing page and feed recommendations",
      "Monthly reporting and strategy call",
    ],
  },
  {
    name: "Multi-Channel Growth",
    channels: ["Google", "Meta", "TikTok"],
    focus: "Google Ads plus one or two more channels, managed together with a coordinated plan.",
    price: "Fee on request",
    priceNote: "confirmed in your proposal",
    items: [
      "Google Ads management included",
      "Add Meta and/or TikTok campaigns",
      "Cross-channel budget and testing plan",
      "Creative and copy across channels",
      "Tracking and conversion review",
      "Weekly performance reporting",
    ],
  },
];

export const pricingFaqs = [
  {
    question: "How much do you charge?",
    answer:
      "Management fees are confirmed in your proposal after a free account review, because scope depends on your channels, budget and goals. We do not publish unverified price figures — you receive a clear, fixed fee before any work begins.",
  },
  {
    question: "Is ad spend included in the fee?",
    answer:
      "No. The management fee and the advertising budget are separate. Ad spend is paid directly to the advertising platforms, and any third-party tool costs are agreed before work begins.",
  },
  {
    question: "Which plan should I choose?",
    answer:
      "If you are starting out or focused on high-intent demand, begin with a Google Ads plan. If you already run Google Ads and want to build demand on other channels, Multi-Channel Growth coordinates them together.",
  },
  {
    question: "Do plans have a long-term lock-in?",
    answer:
      "Monthly management is month to month. The final scope, reporting routine and payment terms are confirmed in your proposal before work begins.",
  },
  {
    question: "Are results guaranteed?",
    answer:
      "No. Results depend on your offer, market, budget, website and many other factors. Our portfolio shows historical account snapshots, not promises of future performance.",
  },
];
