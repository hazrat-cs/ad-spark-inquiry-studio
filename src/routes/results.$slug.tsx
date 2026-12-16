import { createFileRoute, notFound } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { studies } from "@/data/site";
import { PageIntro } from "@/components/page-intro";
import { StudyDetail } from "@/components/results/study-detail";
import { ProjectCta } from "@/components/project-cta";
import { MissingPage, PageError } from "@/components/missing-page";

export const Route = createFileRoute("/results/$slug")({
  loader: ({ params }) => {
    const study = studies.find((item) => item.slug === params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({ title: `${loaderData.study.title} | AG Pro`, description: loaderData.study.summary })
      : seo({
          title: "Account snapshot | AG Pro",
          description: "Selected Google Ads performance report from Ads Genius Pro.",
          noindex: true,
        }),
  component: StudyPage,
  notFoundComponent: () => (
    <MissingPage title="SNAPSHOT NOT FOUND." backTo="/results" backLabel="All work" />
  ),
  errorComponent: PageError,
});

function StudyPage() {
  const { study } = Route.useLoaderData();
  return (
    <main>
      <PageIntro
        eyebrow={`Google Ads / ${study.period}`}
        title={study.title}
        description={study.summary}
      />
      <StudyDetail study={study} />
      <ProjectCta />
    </main>
  );
}
