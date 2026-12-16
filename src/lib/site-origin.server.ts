const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "0.0.0.0", "[::1]"]);

/** Public origin of the site for absolute URLs in sitemap.xml, robots.txt and llms.txt. */
export function siteOrigin(request: Request): string {
  const { host, hostname } = new URL(request.url);
  return `${LOCAL_HOSTNAMES.has(hostname) ? "http" : "https"}://${host}`;
}

/** Preview hosts are not the site's final address and must stay out of search indexes. */
export function isPreviewHost(origin: string): boolean {
  const { hostname } = new URL(origin);
  return hostname.includes("-preview--") || hostname.endsWith(".lovableproject.com");
}
