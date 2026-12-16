/** Head tags every page needs: title, description and social card tags, plus optional schema.org blocks. */
export function seo(input: {
  title: string;
  description: string;
  jsonLd?: object[];
  noindex?: boolean;
}) {
  return {
    meta: [
      { title: input.title },
      { name: "description", content: input.description },
      { property: "og:title", content: input.title },
      { property: "og:description", content: input.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(input.noindex ? [{ name: "robots", content: "noindex" }] : []),
    ],
    scripts: (input.jsonLd ?? []).map((block) => ({
      type: "application/ld+json",
      children: JSON.stringify(block),
    })),
  };
}
