# r0002 feat(blog): notes and quotes

- **Status:** Done
- **Date:** 2027-01-01
- **Implementation:** `6dc9871`. How to write a post: [Readme](../../Readme.md#notes-and-quotes).

## Decisions

Two post kinds next to articles: **Note** (short, never titled, possibly a copy of a Mastodon, Bluesky or Twitter post) and **Quote** (a passage from a web page with its link, mostly untitled).

- **List:** category, then date, in parentheses: `(Quote, 1 Nov 2025)`. Articles show the date only.
- **Untitled posts** show their first words, quotes in quotation marks. Long ones take two lines of text plus the parentheses, three lines at most.
- **Post page:** one line below the content, separated by commas: category, date, "via" and the conversation link. Articles keep their date on top.
- **The bar means someone else's words.** Your own writing never looks like a quote, wherever it was first posted.
- **Replies** show the post you answer, quoted above your own text. Copy only that post, and remove the copy if its author asks.
- **Conversations** are plain links. Replies are not stored, and there are no on-site comments.

The mockups and the options that were dropped are in the history of this folder (commits `5378a1c` to `a23d9bd`).

## Known limits

- On a cut quote, the closing quotation mark can sit apart from the "…".
- The first words are read from the Markdown or MDX source. A quote needs a `<Blockquote>` or a `>` block.
- Untitled posts are left out of the sitemap.

## Reference: Simon Willison

His blog has [entries, links, quotes and notes](https://simonwillison.net/) and describes [how the link blog works](https://simonwillison.net/2024/Dec/22/link-blog/). Taken over: credit, "via" and untitled [notes](https://simonwillison.net/2025/Mar/26/notes/). Left out: tags, type navigation, a highlights column.

## Later, if wanted

Reply counts fetched by the daily build; importing old posts.
