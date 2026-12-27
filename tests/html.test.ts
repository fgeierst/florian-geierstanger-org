import assert from "node:assert/strict";
import test from "node:test";
import { excerpt, withTrailingSlash } from "../src/lib/html.ts";

test("adds a trailing slash only when missing", () => {
  assert.equal(withTrailingSlash("/filme"), "/filme/");
  assert.equal(withTrailingSlash("/filme/"), "/filme/");
  assert.equal(withTrailingSlash("/"), "/");
});

test("uses the first substantial paragraph as plain text", () => {
  const html = `<pre>code</pre><p>Kurz.</p><p class="x">Ein <a href="/">Film</a> &#x26; ein\n Gespräch &quot;im Kino&quot; über das Sehen und Hören.</p>`;
  assert.equal(excerpt(html), 'Ein Film & ein Gespräch "im Kino" über das Sehen und Hören.');
});

test("cuts long text at a word boundary", () => {
  const result = excerpt(`<p>${"Wort, ".repeat(60)}</p>`)!;
  assert.ok(result.length <= 160);
  assert.match(result, /Wort…$/);
});

test("skips captions and introductory paragraphs", () => {
  const filler = "x".repeat(60);
  const html = `<figcaption><p>Foto ${filler}</p></figcaption><p>Liste ${filler}:</p><p>Text<br>${filler}</p>`;
  assert.equal(excerpt(html), `Text ${filler}`);
});

test("returns undefined without a suitable paragraph", () => {
  assert.equal(excerpt("<ul><li>Buch</li></ul><p>Kurz.</p>"), undefined);
});
