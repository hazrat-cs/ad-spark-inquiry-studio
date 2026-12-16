import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageIntro } from "@/components/page-intro";
import { EnquiryForm } from "@/components/contact/enquiry-form";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Request a Free Account Review — Ads Genius Pro",
      description:
        "Request a free advertising account review from Ads Genius Pro. Share your business, goals and budget across Google, Meta or TikTok ads.",
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Let’s talk / Your free account review"
        title="REQUEST A FREE ACCOUNT REVIEW."
        description="Share a little about your business and your current advertising. We’ll review your account or goals and come back with honest, practical next steps — no pressure, no one-size-fits-all pitch."
      />
      <EnquiryForm />
    </main>
  );
}
