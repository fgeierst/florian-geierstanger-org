/** Helpers for the two post kinds next to articles. No `category` means article. */
export type Kind = "note" | "quote";

/** Untitled list entries longer than this are clamped to two lines. */
export const CLAMP_FROM = 40;
/** Also cut at build time: screen readers read what is in the page, not what is visible. */
const EXCERPT_LENGTH = 200;

export function getKind(category: unknown): Kind | undefined {
  return category === "note" || category === "quote" ? category : undefined;
}

export function truncate(text: string, length = EXCERPT_LENGTH): string {
  if (text.length <= length) return text;
  const cut = text.slice(0, length + 1);
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > 0 ? space : length).replace(/[,;:.!?]+$/, "")}…`;
}

const ENTITIES = { lt: "<", gt: ">", quot: '"', amp: "&" };

function toPlainText(markdown: string): string {
  return (
    markdown
      .replace(/^(import|export)\s.*$/gm, "")
      .replace(/<!--[\s\S]*?-->|\{\/\*[\s\S]*?\*\/\}/g, "")
      .replace(/<video\b[\s\S]*?<\/video>/g, "")
      // Inline tags go without a trace, so no space appears before punctuation
      .replace(/<\/?(a|abbr|b|code|em|i|span|strong)\b[^>]*>/g, "")
      .replace(/<(?:"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\}|[^<>"'{}])*>/g, " ")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/^\s*(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
      .replace(/[*`]|\b_|_\b/g, "")
      .replace(/(?<!\S)https?:\/\/\S+/g, "")
      .replace(/&(lt|gt|quot|amp);/g, (_, name: "lt" | "gt" | "quot" | "amp") => ENTITIES[name])
      .replace(/\s+/g, " ")
      .trim()
  );
}

const BLOCKQUOTE = /<Blockquote\b((?:"[^"]*"|'[^']*'|\{[^}]*\}|[^>"'{])*)>([\s\S]*?)<\/Blockquote>/;

/** The first words of an untitled post, taken from its Markdown or MDX source. */
export function getExcerpt(source: string, kind: Kind): { text: string; lang?: string } {
  const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---/, "");

  if (kind === "quote") {
    const component = body.match(BLOCKQUOTE);
    const markdown = body.match(/^(?:>.*(?:\r?\n|$))+/m);
    const quoted = component?.[2] ?? markdown?.[0].replace(/^>\s?/gm, "");
    if (quoted) {
      return {
        // A leading "[...]" marks an omission: kept on the page, noise in the list
        text: truncate(toPlainText(quoted).replace(/^(\[(\.{3}|…)\]|\((\.{3}|…)\))\s*/, "")),
        lang: component?.[1].match(/\blang="([^"]*)"/)?.[1],
      };
    }
  }

  const text = truncate(toPlainText(body));
  if (text) return { text };
  if (/<video\b|<VideoEmbed\b/.test(body)) return { text: "Video" };
  if (/!\[|<Gallery\b|<Image\b|<img\b/.test(body)) return { text: "Photo" };
  return { text: "" };
}

/** The name of the platform a post or conversation lives on. */
export function getPlatform(url: string): string {
  const { hostname, pathname } = new URL(url);
  const host = hostname.replace(/^www\./, "");
  if (host === "bsky.app") return "Bluesky";
  if (host === "twitter.com" || host === "x.com") return "Twitter";
  if (host.includes("mastodon") || pathname.startsWith("/@")) return "Mastodon";
  return host;
}

/** How many posts a view shows before a year is chosen. */
export const LATEST_COUNT = 25;

export const FILTERS = ["articles", "notes", "quotes"] as const;
export type Filter = (typeof FILTERS)[number];

type Dated = { frontmatter: { category?: unknown; publishDate: string } };

export function filterPosts<T extends Dated>(posts: T[], filter?: Filter): T[] {
  if (!filter) return posts;
  const kind = { articles: undefined, notes: "note", quotes: "quote" }[filter];
  return posts.filter((post) => getKind(post.frontmatter.category) === kind);
}

export function getYear(post: Dated): number {
  return new Date(post.frontmatter.publishDate).getUTCFullYear();
}

/** Years with their number of posts, newest first. */
export function countByYear(posts: Dated[]): [year: number, count: number][] {
  const counts = new Map<number, number>();
  for (const post of posts) {
    counts.set(getYear(post), (counts.get(getYear(post)) ?? 0) + 1);
  }
  return [...counts].sort(([a], [b]) => b - a);
}

export function getBlogPath(filter?: Filter, year?: number): string {
  return `/${["blog", filter, year].filter(Boolean).join("/")}/`;
}
