import { createFileRoute } from "@tanstack/react-router";
import { siteOrigin } from "@/lib/site-origin.server";
import { business, services, studies } from "@/data/site";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = siteOrigin(request);
        const body = `# Ads Genius Pro

> Independent digital marketing services across Google, Meta and TikTok.

## Services
${services.map((service) => `- [${service.name}](${origin}/services/${service.slug}): ${service.description}`).join("\n")}

## Selected Google Ads account snapshots
Historical, platform-reported results from Hazrat Ali’s portfolio; not guarantees.
${studies.map((study) => `- [${study.title}](${origin}/results/${study.slug}): ${study.summary}`).join("\n")}

## Pricing
- [Ad management plans](${origin}/pricing): Essentials, Growth and Full-Funnel Growth, billed monthly or as 3-month and 6-month terms.

## Contact
- [Start a conversation](${origin}/contact)
- Email: ${business.email}
`;
        return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
      },
    },
  },
});
