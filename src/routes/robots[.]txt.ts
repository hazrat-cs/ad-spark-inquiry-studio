import { createFileRoute } from "@tanstack/react-router";
import { isPreviewHost, siteOrigin } from "@/lib/site-origin.server";

// Assistants that fetch a page to answer a question and cite the site back.
const AI_ANSWER_AGENTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "DuckAssistBot",
  "MistralAI-User",
  "meta-webindexer",
  "meta-externalfetcher",
  "Amzn-SearchBot",
  "Amzn-User",
];

// Crawlers and tokens that mean "train generative models on this content".
const AI_TRAINING_AGENTS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "Amazonbot",
  "Bytespider",
];

const CONTENT_SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=no";

function publishedRules(origin: string): string[] {
  return [
    "User-agent: *",
    CONTENT_SIGNAL,
    "Allow: /",
    "",
    ...AI_ANSWER_AGENTS.flatMap((agent) => [
      `User-agent: ${agent}`,
      CONTENT_SIGNAL,
      "Allow: /",
      "",
    ]),
    ...AI_TRAINING_AGENTS.flatMap((agent) => [`User-agent: ${agent}`, "Disallow: /", ""]),
    `Sitemap: ${origin}/sitemap.xml`,
  ];
}

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = siteOrigin(request);
        const lines = isPreviewHost(origin)
          ? ["User-agent: *", "Disallow: /"]
          : publishedRules(origin);
        return new Response(`${lines.join("\n")}\n`, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
