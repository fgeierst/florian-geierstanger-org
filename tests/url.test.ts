import assert from "node:assert/strict";
import test from "node:test";
import { withTrailingSlash } from "../src/lib/url.ts";

test("adds a trailing slash only when missing", () => {
  assert.equal(withTrailingSlash("/filme"), "/filme/");
  assert.equal(withTrailingSlash("/filme/"), "/filme/");
  assert.equal(withTrailingSlash("/"), "/");
});
