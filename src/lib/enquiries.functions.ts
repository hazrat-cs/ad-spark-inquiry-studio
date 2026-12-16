import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { enquirySchema } from "./enquiry-schema";

// `trap` is the hidden honeypot field: people leave it empty, bots fill it.
const submissionSchema = enquirySchema.extend({ trap: z.string().max(500) });

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => submissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { trap, ...enquiry } = data;
    if (trap) return { ok: true };

    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enquiries").insert({
      id,
      name: enquiry.name,
      email: enquiry.email,
      company: enquiry.company || null,
      website: enquiry.website || null,
      service: enquiry.service,
      budget: enquiry.budget,
      message: enquiry.message,
    });
    if (error) {
      console.error("enquiry insert failed:", error.message);
      return { ok: false };
    }

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "New enquiry from the Ads Genius Pro website",
        text: [
          `Name: ${enquiry.name}`,
          `Email: ${enquiry.email}`,
          `Business: ${enquiry.company || "-"}`,
          `Website: ${enquiry.website || "-"}`,
          `Service: ${enquiry.service}`,
          `Monthly ad budget: ${enquiry.budget}`,
          "",
          enquiry.message,
        ].join("\n"),
        replyTo: enquiry.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));

    return { ok: true };
  });
