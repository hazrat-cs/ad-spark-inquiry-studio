import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Google Ads",
  "Meta Ads",
  "TikTok Ads",
  "Multiple platforms",
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000–$3,500",
  "$3,500–$10,000",
  "$10,000+",
  "Not sure yet",
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(150, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  company: z.string().trim().max(200, "Business name is too long."),
  website: z.string().trim().max(500, "Website address is too long."),
  service: z.enum(SERVICE_OPTIONS, "Please select a service."),
  budget: z.enum(BUDGET_OPTIONS, "Please select a budget."),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(5000, "Message is too long."),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
