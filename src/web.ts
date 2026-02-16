const BASE_URL = "https://hytalemodding.dev";

const DOC_PAGES: Record<string, string> = {
  // Plugin guides
  commands: "/guides/commands",
  events: "/guides/events",
  persistence: "/guides/persistence",
  config: "/guides/config",
  permissions: "/guides/permissions",
  items: "/guides/items",
  blocks: "/guides/blocks",
  teleportation: "/guides/teleportation",
  setup: "/guides/setup",
  "build-test": "/guides/build-test",
  logging: "/guides/logging",
  // Official docs
  "custom-ui": "/docs/custom-ui",
  "npc-doc": "/docs/npc-doc",
  worldgen: "/docs/worldgen",
  // Reference
  faq: "/reference/faq",
  "server-plugin-insights": "/reference/server-plugin-insights",
};

interface CacheEntry {
  content: string;
  fetchedAt: number;
}

const cache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

function stripHtmlToText(html: string): string {
  // Remove script and style blocks
  let text = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");
  text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "");
  // Remove nav/header/footer
  text = text.replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, "");
  text = text.replace(/<header[^>]*>[\s\S]*?<\/header>/gi, "");
  text = text.replace(/<footer[^>]*>[\s\S]*?<\/footer>/gi, "");

  // Convert headings to markdown-style
  text = text.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n");
  text = text.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n");
  text = text.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n");
  text = text.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, "\n#### $1\n");

  // Convert code blocks
  text = text.replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, "\n```\n$1\n```\n");
  text = text.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, "`$1`");

  // Convert list items
  text = text.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "- $1\n");

  // Convert paragraphs and breaks
  text = text.replace(/<br\s*\/?>/gi, "\n");
  text = text.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, "$1\n\n");

  // Strip remaining HTML tags
  text = text.replace(/<[^>]+>/g, "");

  // Decode HTML entities
  text = text.replace(/&amp;/g, "&");
  text = text.replace(/&lt;/g, "<");
  text = text.replace(/&gt;/g, ">");
  text = text.replace(/&quot;/g, '"');
  text = text.replace(/&#39;/g, "'");
  text = text.replace(/&nbsp;/g, " ");

  // Clean up whitespace
  text = text.replace(/\n{3,}/g, "\n\n");
  text = text.trim();

  return text;
}

async function fetchPage(url: string): Promise<string> {
  const cached = cache.get(url);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.content;
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
  }

  const html = await response.text();
  const content = stripHtmlToText(html);

  cache.set(url, { content, fetchedAt: Date.now() });
  return content;
}

export async function fetchWebDocs(slug: string): Promise<string> {
  const normalized = slug.toLowerCase().replace(/[^a-z0-9-]/g, "");

  const path = DOC_PAGES[normalized];
  if (path) {
    try {
      const content = await fetchPage(`${BASE_URL}${path}`);
      return `# ${normalized} (from hytalemodding.dev)\n\n${content}`;
    } catch (err) {
      return `Error fetching docs for "${slug}": ${err instanceof Error ? err.message : String(err)}`;
    }
  }

  // Try fuzzy match
  const keys = Object.keys(DOC_PAGES);
  const matches = keys.filter((k) => k.includes(normalized) || normalized.includes(k));

  if (matches.length === 1) {
    try {
      const content = await fetchPage(`${BASE_URL}${DOC_PAGES[matches[0]]}`);
      return `# ${matches[0]} (from hytalemodding.dev)\n\n${content}`;
    } catch (err) {
      return `Error fetching docs for "${slug}": ${err instanceof Error ? err.message : String(err)}`;
    }
  }

  if (matches.length > 1) {
    return `Multiple matches for "${slug}": ${matches.join(", ")}. Please be more specific.`;
  }

  return `No known doc page for "${slug}". Available pages: ${keys.join(", ")}`;
}
