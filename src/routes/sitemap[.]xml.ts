import { createFileRoute } from "@tanstack/react-router";
import { siteOrigin } from "@/lib/site-origin.server";
import { services, studies } from "@/data/site";

const STATIC_PATHS = ["/", "/services", "/pricing", "/results", "/about", "/contact", "/privacy"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = siteOrigin(request);
        const paths = [
          ...STATIC_PATHS,
          ...services.map((service) => `/services/${service.slug}`),
          ...studies.map((study) => `/results/${study.slug}`),
        ];
        const urls = paths
          .map((path) => `\t<url>\n\t\t<loc>${origin}${path}</loc>\n\t</url>`)
          .join("\n");
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
          {
            headers: {
              "Content-Type": "application/xml; charset=utf-8",
              "Cache-Control": "public, max-age=3600",
            },
          },
        );
      },
    },
  },
});
