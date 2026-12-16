import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry-schema";

const valid = {
  name: "Rahim Uddin",
  email: "rahim@example.com",
  company: "",
  website: "",
  service: "Google Ads",
  budget: "Not sure yet",
  message: "We want more leads from search.",
};

describe("enquiry form rules", () => {
  it("accepts an enquiry with only the required fields filled", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a message shorter than 10 characters", () => {
    expect(enquirySchema.safeParse({ ...valid, message: "Too short" }).success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a service that is not one of the offered options", () => {
    expect(enquirySchema.safeParse({ ...valid, service: "SEO" }).success).toBe(false);
  });
});
