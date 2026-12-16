import { createFileRoute, notFound } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { business, services } from "@/data/site";
import { PageIntro } from "@/components/page-intro";
import { ServiceDetail } from "@/components/services/service-detail";
import { ProjectCta } from "@/components/project-cta";
import { OtherServices } from "@/components/services/other-services";
import { MissingPage, PageError } from "@/components/missing-page";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((item) => item.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({
          title: `${loaderData.service.name} Management — Ads Genius Pro`,
          description: loaderData.service.description,
          jsonLd: [
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: loaderData.service.name,
              description: loaderData.service.description,
              provider: { "@type": "Organization", name: business.name },
            },
          ],
        })
      : seo({
          title: "Service — Ads Genius Pro",
          description: "Explore digital advertising services from Ads Genius Pro.",
          noindex: true,
        }),
  component: ServicePage,
  notFoundComponent: () => (
    <MissingPage title="SERVICE NOT FOUND." backTo="/services" backLabel="All services" />
  ),
  errorComponent: PageError,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  return (
    <main>
      <PageIntro
        eyebrow={`${service.number} / ${service.name}`}
        title={service.tagline}
        description={service.description}
        cta
      />
      <ServiceDetail service={service} />
      <OtherServices currentSlug={service.slug} />
      <ProjectCta />
    </main>
  );
}
