import heroImg from "@/assets/hero.png.asset.json";
import trackingImg from "@/assets/tracking.webp.asset.json";
import paidMediaImg from "@/assets/paid-media.webp.asset.json";
import creativeImg from "@/assets/creative.webp.asset.json";
import case1Img from "@/assets/case-1.png.asset.json";
import case2Img from "@/assets/case-2.png.asset.json";
import case3Img from "@/assets/case-3.png.asset.json";

export type Study = {
  slug: string;
  title: string;
  period: string;
  image: string;
  metrics: [string, string][];
  goal: string;
  strategy: string;
  outcome: string;
  summary: string;
  note: string;
};
export const business = {
  name: "Ads Genius Pro",
  email: "hazrat.ppc@gmail.com",
  phone: "+8801635351199",
  location: "Dhaka, Bangladesh",
  portfolio: "https://hazrat-gads.netlify.app/",
  hero: heroImg.url,
};
export const services = [
  {
    slug: "google-ads",
    name: "Google Ads",
    number: "01",
    tagline: "Be there when they’re searching.",
    description:
      "Turn high-intent searches into your next sale. Search, Shopping and Performance Max campaigns built around your business goals.",
    image: trackingImg.url,
    items: [
      "Search campaigns & keyword research",
      "Shopping & Merchant Center optimization",
      "Performance Max & audience signals",
      "Smart Bidding & budget pacing",
      "Conversion tracking & actionable reporting",
    ],
    approach:
      "We start with your offer, margins and search demand. Then we build a focused account structure, validate conversion tracking and continuously refine keywords, feeds, ads and bidding.",
    fit: "E-commerce stores, B2B businesses and local services looking to reach people who are actively searching.",
  },
  {
    slug: "meta-ads",
    name: "Meta Ads",
    number: "02",
    tagline: "Make the scroll stop here.",
    description:
      "Build demand on Facebook and Instagram with audience-led campaigns, fresh creative and a clear path from discovery to conversion.",
    image: paidMediaImg.url,
    items: [
      "Facebook & Instagram campaign setup",
      "Audience research & prospecting",
      "Retargeting campaign strategy",
      "Ad copy & creative testing",
      "Pixel review & performance reporting",
    ],
    approach:
      "We connect your offer with the right audience, build a testing plan for messaging and creative, and use conversion signals to improve campaign decisions over time.",
    fit: "Online brands, service businesses and businesses that need to turn discovery into leads or purchases.",
  },
  {
    slug: "tiktok-ads",
    name: "TikTok Ads",
    number: "03",
    tagline: "Native to the feed. Built for action.",
    description:
      "Reach new audiences through platform-first creative, focused testing and TikTok campaigns designed for meaningful business outcomes.",
    image: creativeImg.url,
    items: [
      "TikTok campaign strategy & setup",
      "Audience & creative research",
      "Short-form creative direction",
      "Structured ad testing & optimization",
      "Pixel setup review & reporting",
    ],
    approach:
      "We identify the angles that fit your audience and offer, develop a platform-native testing plan, and refine campaigns using creative performance and conversion data.",
    fit: "Consumer brands and businesses with a visual offer, a clear audience and a willingness to test short-form creative.",
  },
];
export const studies: [Study, Study, Study] = [
  {
    slug: "high-intent-traffic",
    title: "High-intent traffic. Efficient cost per click.",
    period: "Jun 10 – Nov 6, 2026",
    image: case1Img.url,
    metrics: [
      ["4.98%", "Click-through rate"],
      ["$0.08", "Average CPC"],
      ["$90,969.46", "Conversion value"],
    ],
    goal: "Reach high-intent searchers efficiently and turn that intent into conversions.",
    strategy:
      "A five-month Google Ads campaign focused on search demand, with close attention to keyword selection, ad relevance and cost control.",
    outcome:
      "A 4.98% click-through rate and a $0.08 average CPC over the window, with $90,969.46 in platform-reported conversion value.",
    summary:
      "A five-month Google Ads account snapshot showing a 4.98% click-through rate and an average cost per click of $0.08.",
    note: "The account report records $90,969.46 in conversion value and 45.37 conversions for this window. Conversion value is platform-reported and is not the same as net profit.",
  },
  {
    slug: "autumn-performance",
    title: "A focused window. A measurable return.",
    period: "Oct 7 – Nov 5, 2026",
    image: case2Img.url,
    metrics: [
      ["1,625.60%", "Reported actual ROAS"],
      ["2.69K", "Clicks"],
      ["$0.16", "Average CPC"],
    ],
    goal: "Generate a measurable return on ad spend within a focused 30-day window.",
    strategy:
      "A concentrated Google Ads push with active bid, audience and creative management across the period.",
    outcome:
      "2.69K clicks at a $0.16 average CPC and 1,625.60% reported actual ROAS for the window.",
    summary:
      "A 30-day Google Ads snapshot with 2.69K clicks, a $0.16 average cost per click and 1,625.60% reported actual ROAS.",
    note: "The snapshot also shows a 2.60% click-through rate. These figures describe this specific reporting window, not a forecast or a guaranteed outcome.",
  },
  {
    slug: "summer-campaigns",
    title: "More qualified traffic. Less cost per click.",
    period: "Jun 10 – Jul 10, 2026",
    image: case3Img.url,
    metrics: [
      ["5.62K", "Clicks"],
      ["$0.09", "Average CPC"],
      ["4.42%", "Click-through rate"],
    ],
    goal: "Bring more qualified traffic to the site at a controlled cost per click.",
    strategy:
      "One month of Google Ads activity tuned for click volume and cost efficiency across relevant search terms.",
    outcome: "5.62K clicks at a $0.09 average CPC and a 4.42% click-through rate over the month.",
    summary:
      "One month of Google Ads activity showing 5.62K clicks at a $0.09 average cost per click and a 4.42% click-through rate.",
    note: "The source account snapshot reports 5,500.02% actual ROAS for this period. Attribution settings, business economics and reporting windows affect how results should be interpreted.",
  },
];
export const process = [
  {
    title: "First conversation",
    text: "We learn your business, goals and audience, and agree what a valuable conversion looks like. No templates, no assumptions — the strategy comes from you.",
  },
  {
    title: "Build the foundation",
    text: "Tracking first. Then campaigns, audiences and creative, with a clear testing plan and a budget you control.",
  },
  {
    title: "Launch & optimize",
    text: "We launch the campaigns, watch the signals, cut wasted spend and improve what matters to your business.",
  },
  {
    title: "Grow & report",
    text: "We scale what works, keep learning and keep you informed with clear, honest reports.",
  },
];
export const faqs = [
  {
    question: "Which businesses do you work with?",
    answer:
      "We support e-commerce, B2B and service businesses. We choose the advertising channels and approach around your offer, audience and goals.",
  },
  {
    question: "Do I need to advertise on all three platforms?",
    answer:
      "No. Start with the channel that best matches your goals and budget. We can build a coordinated plan when your business is ready.",
  },
  {
    question: "How much should I spend on ads?",
    answer:
      "There is no one-size-fits-all budget. We review your market, margins and conversion goals before recommending a starting budget. Advertising spend and management fees are discussed separately.",
  },
  {
    question: "Can you work with an existing ad account?",
    answer:
      "Yes. We can review your current account, check tracking and identify improvements before agreeing on the scope of work.",
  },
  {
    question: "Are results guaranteed?",
    answer:
      "No. Results depend on your offer, market, budget, website and many other factors. Our portfolio shows historical account snapshots, not promises of future performance.",
  },
];
export const industries = [
  {
    name: "E-commerce",
    icon: "shopping-bag",
    focus: "Shopping, Performance Max and feed health, measured against ROAS and conversion value.",
    approach:
      "We tighten product feeds, structure campaigns around margins and best-sellers, and optimize for profitable conversion value rather than clicks alone.",
  },
  {
    name: "Local services",
    icon: "map-pin",
    focus:
      "Location targeting, call tracking and lead-focused campaigns that bring nearby customers to you.",
    approach:
      "We target your service area precisely, set up call and form tracking, and build campaigns around booked jobs and qualified leads.",
  },
  {
    name: "B2B",
    icon: "briefcase",
    focus: "High-intent search terms and lead quality for longer, considered buying cycles.",
    approach:
      "We focus on the searches that signal buying intent, qualify leads through forms and remarketing, and report on pipeline over time.",
  },
  {
    name: "Growing brands",
    icon: "trending-up",
    focus: "Scalable creative testing and audience building across Meta and TikTok.",
    approach:
      "We build a structured creative testing plan, develop audiences that compound, and balance new-customer acquisition with retargeting.",
  },
];
