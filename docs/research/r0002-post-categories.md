# r0002 feat(blog): notes, quotes and social post copies

- **Status:** Proposed, waiting for a decision
- **Date:** 2027-01-01
- **Mockups:** [`r0002/mockups.html`](r0002/mockups.html) (open locally; the images below are taken from it)

## Goal

Add two post kinds next to articles: **Note** (short, no headline needed, possibly a copy of a Mastodon, Bluesky or Twitter post) and **Quote** (a passage from a web page with its link). Keep the design minimal and keep one entry per list item. Readers must be able to get from a social post copy to the original conversation. On-site comments are out of scope.

## Recommendation

1. **List:** option A, a word next to the date.
2. **Post page:** a solid bar means "first published somewhere else". Quotes and imported posts get it (P1), notes written here do not (P2).
3. **Conversation:** link only (T1). Add reply counts later if wanted (T2).

Option B is the choice if the list should carry a visual mark rather than a word.

## Reference: Simon Willison

His blog has [entries, links, quotes and notes](https://simonwillison.net/), and describes [how the link blog works](https://simonwillison.net/2024/Dec/22/link-blog/): short commentary, credit to the author, and "via" for where he found it. [Notes](https://simonwillison.net/2025/Mar/26/notes/) cover what he would once have tweeted. The network of the research session blocked his site, so this comes from search summaries and says nothing about his visual design.

Taken over: credit and "via", untitled notes. Left out: tags, type navigation, a highlights column.

## 1. Blog overview

### A. Word next to the date (recommended)

![List where only notes and quotes carry a word after the date](r0002/a.png)

### B. Bullet as marker

![List with a quotation mark or dash in place of some bullets](r0002/b.png)

### C. Bar in the margin

![List with a solid or dotted vertical bar in place of some bullets](r0002/c.png)

### D. Typography only

![List with quotation marks and light italic titles](r0002/d.png)

## 2. Post page

### Quote

![Quote post with bar, author link and via line](r0002/quote.png)

### P1. Imported social post (recommended for copies)

![Social post in the quote style with a link to the conversation](r0002/p1.png)

### P2. Note written here (recommended for native notes)

![Plain note with reply links below](r0002/p2.png)

### P3. Dotted bar for all notes

![Note with a dotted bar](r0002/p3.png)

## 3. Back to the conversation

![Link only, reply counts, and replies on click](r0002/t.png)

A fourth way, storing copies of other people's replies, is not proposed: it publishes their words without asking, and later edits and deletions would not carry over.

## Content model

Files stay in `src/pages/blog/`. No `category` means article. `category: "quote"` already exists on one post.

```yaml
# Quote
title: "Quoting François Chollet"
publishDate: "2025-11-01"
category: "quote"
source: { author: "François Chollet", url: "…", via: "…" }

# Copy of a post first published elsewhere (bar)
publishDate: "2026-03-03"
category: "note"
original: "https://bsky.app/profile/…/post/…"

# Note written here, then shared (no bar)
publishDate: "2026-07-12"
category: "note"
discussion: ["https://mastodon.social/@kinoauge/…"]
```

- The copy's text and images live in the repository, so it survives if the platform or account goes away. Images need alt text.
- Twitter: copy the text by hand or from the account's data export, and keep the link.
- A `discussion` link exists only after sharing, so it is added in a second commit.

## What implementation touches

| File | Change |
|:--|:--|
| `BlogItem.astro` | Add the label; build list text for untitled notes |
| `PostLayout.astro` | Heading and `<title>` fallback for untitled notes; render source and conversation links |
| `Blockquote.astro` | Reused; allow the "conversation" link in the caption |
| `sitemap.astro` | Handle untitled notes, or leave notes out |
| `.pages.yml` | Add the new fields if posts should be editable there |

An untitled note shows its first words in the list, cut at a word boundary after about 60 characters, and "Note, 12 July 2026" as its page title. "One line" means one list item: long titles still wrap on a phone, as they do today.

## Open questions

1. A, or B?
2. Should a link shared *without* a quoted passage also count as "Quote", or be named "Link"?
3. Should notes appear in the main list (assumed here), given they may soon outnumber articles?
4. Keep old "Notes January 2024" as an article (assumed), or split it into quotes?
