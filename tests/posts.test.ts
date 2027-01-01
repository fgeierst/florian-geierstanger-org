import assert from "node:assert/strict";
import test from "node:test";
import {
  countByYear,
  filterPosts,
  getBlogPath,
  getExcerpt,
  getKind,
  getPlatform,
  truncate,
} from "../src/lib/posts.ts";

const frontmatter = '---\ncategory: "note"\n---\n\n';

test("knows notes and quotes, everything else is an article", () => {
  assert.equal(getKind("note"), "note");
  assert.equal(getKind("quote"), "quote");
  assert.equal(getKind(undefined), undefined);
});

test("cuts at a word boundary", () => {
  assert.equal(truncate("one two three", 20), "one two three");
  assert.equal(truncate("one two, three", 10), "one two…");
});

test("takes the quoted words, not the comment, and their language", () => {
  const source = `${frontmatter}import Blockquote from "../../components/Blockquote.astro";

<Blockquote
  author="A > B"
  url="https://example.com"
  lang="de"
>
  Keine **Übergangsfristen** mehr.
</Blockquote>

My comment.`;
  assert.deepEqual(getExcerpt(source, "quote"), {
    text: "Keine Übergangsfristen mehr.",
    lang: "de",
  });
});

test("also reads Markdown quotes", () => {
  assert.equal(
    getExcerpt(`${frontmatter}> Quoted\n> words.\n\nComment.`, "quote").text,
    "Quoted words.",
  );
});

test("turns a note into plain text", () => {
  const source = `${frontmatter}A [link](https://example.com), \`code\` and snake_case.`;
  assert.equal(getExcerpt(source, "note").text, "A link, code and snake_case.");
});

test("names media when a note has no text", () => {
  assert.equal(getExcerpt(`${frontmatter}![Alt](./a.jpg)`, "note").text, "Photo");
  assert.equal(
    getExcerpt(
      `${frontmatter}import a from "./a.jpg";\n\n<Gallery images={[{ src: a, alt: "x" }]} />`,
      "note",
    ).text,
    "Photo",
  );
  assert.equal(
    getExcerpt(
      `${frontmatter}<video controls src="/a.mp4">\n  <track src="/a.vtt" />\n</video>`,
      "note",
    ).text,
    "Video",
  );
});

test("names the platform", () => {
  assert.equal(getPlatform("https://bsky.app/profile/a/post/b"), "Bluesky");
  assert.equal(getPlatform("https://x.com/a/status/1"), "Twitter");
  assert.equal(getPlatform("https://chaos.social/@a/1"), "Mastodon");
  assert.equal(getPlatform("https://www.example.com/a"), "example.com");
});

test("skips a leading omission mark in a quote", () => {
  for (const mark of ["[...]", "[…]", "(…)"]) {
    assert.equal(
      getExcerpt(`${frontmatter}> ${mark} kept words […] here`, "quote").text,
      "kept words […] here",
    );
  }
});

test("decodes entities and leaves out bare URLs", () => {
  const source = `${frontmatter}About <code>&lt;audio&gt;</code>, <em>video</em> &amp; more.\n\nhttps://example.com/a/`;
  assert.equal(getExcerpt(source, "note").text, "About <audio>, video & more.");
});

const post = (publishDate: string, category?: string) => ({
  frontmatter: { publishDate, category },
});

test("filters by kind, articles being the posts without one", () => {
  const posts = [post("2026-01-01"), post("2026-01-02", "note"), post("2025-01-01", "quote")];
  assert.deepEqual(filterPosts(posts), posts);
  assert.deepEqual(filterPosts(posts, "articles"), [posts[0]]);
  assert.deepEqual(filterPosts(posts, "notes"), [posts[1]]);
  assert.deepEqual(filterPosts(posts, "quotes"), [posts[2]]);
});

test("counts posts per year, newest year first", () => {
  assert.deepEqual(
    countByYear([post("2024-12-31"), post("2026-01-01"), post("2024-01-01")]),
    [[2026, 1], [2024, 2]],
  );
});

test("builds the address of a view", () => {
  assert.equal(getBlogPath(), "/blog/");
  assert.equal(getBlogPath("notes"), "/blog/notes/");
  assert.equal(getBlogPath(undefined, 2024), "/blog/2024/");
  assert.equal(getBlogPath("notes", 2024), "/blog/notes/2024/");
});
