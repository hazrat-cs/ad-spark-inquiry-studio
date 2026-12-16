import { describe, expect, it } from "vitest";
import { formatUsd, planQuote, plans, terms } from "@/data/pricing";

const quote = (planName: string, termId: string) => {
  const plan = plans.find((item) => item.name === planName);
  const term = terms.find((item) => item.id === termId);
  if (!plan || !term) throw new Error("missing plan or term");
  return planQuote(plan, term);
};

describe("plan pricing", () => {
  it("charges the monthly fees with no saving", () => {
    expect(quote("Essentials", "monthly")).toMatchObject({ price: 800, save: 0 });
    expect(quote("Growth", "monthly").price).toBe(1550);
    expect(quote("Full-Funnel Growth", "monthly").price).toBe(2300);
  });

  it("shows the 3-month saving against paying monthly", () => {
    expect(quote("Essentials", "3-months")).toMatchObject({ price: 2300, was: 2400, save: 100 });
    expect(quote("Growth", "3-months")).toMatchObject({ price: 4400, was: 4650, save: 250 });
    expect(quote("Full-Funnel Growth", "3-months")).toMatchObject({
      price: 6400,
      was: 6900,
      save: 500,
    });
    expect(formatUsd(quote("Essentials", "3-months").perMonth)).toBe("$766.67");
  });

  it("shows the 6-month saving against paying monthly", () => {
    expect(quote("Essentials", "6-months")).toMatchObject({ price: 4000, was: 4800, save: 800 });
    expect(quote("Growth", "6-months")).toMatchObject({ price: 8000, was: 9300, save: 1300 });
    expect(quote("Full-Funnel Growth", "6-months")).toMatchObject({
      price: 12000,
      was: 13800,
      save: 1800,
    });
  });
});
