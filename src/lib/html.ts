/** The server redirects page URLs without a trailing slash, so link to the final URL. */
export function withTrailingSlash(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(text: string): string {
  return text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (match, hex, dec, name) => {
    if (hex) return String.fromCodePoint(parseInt(hex, 16));
    if (dec) return String.fromCodePoint(Number(dec));
    return ENTITIES[name] ?? match;
  });
}

/**
 * Plain text of the first substantial paragraph, cut at a word boundary.
 * Skips captions and paragraphs that only introduce what follows ("… :").
 */
export function excerpt(html: string, maxLength = 160, minLength = 50): string | undefined {
  const body = html.replace(/<figcaption[\s\S]*?<\/figcaption>/g, "");
  for (const [, paragraph] of body.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)) {
    const text = decodeEntities(paragraph.replace(/<br[^>]*>/g, " ").replace(/<[^>]+>/g, ""))
      .replace(/\s+/g, " ")
      .trim();
    if (text.length < minLength || text.endsWith(":")) continue;
    if (text.length <= maxLength) return text;
    const cut = text.slice(0, maxLength);
    return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:–—-]+$/, "")}…`;
  }
  return undefined;
}
