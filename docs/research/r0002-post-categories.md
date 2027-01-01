# r0002 feat(blog): notes, quotes and social post copies

- **Status:** Proposed; list and replies decided, metadata placement open
- **Date:** 2027-01-01
- **Mockups:** [`r0002/mockups.html`](r0002/mockups.html) (open locally; the images below are taken from it)

## Goal

Add two post kinds next to articles: **Note** (short, never has a title, possibly a copy of a Mastodon, Bluesky or Twitter post) and **Quote** (a passage from a web page with its link, usually without a title). Keep the design minimal and keep one entry per list item. Readers must be able to get to the original conversation. On-site comments are out of scope.

## Decisions

- Notes have no title. Quotes may have one, such as "Quoting …", but mostly do not.
- In the list, the parentheses hold the category, then the date. Quotes are labelled like notes, and untitled ones are also in quotation marks.
- Long quotes are cut to one line with "…".
- Your own writing never looks like a quote, including posts copied from elsewhere. The bar means someone else's words.
- Replies show the other person's post above yours (option R2).

Dropped options from earlier rounds are in the history of this file (commits `5378a1c`, `12c7cb5`).

## Reference: Simon Willison

His blog has [entries, links, quotes and notes](https://simonwillison.net/), and describes [how the link blog works](https://simonwillison.net/2024/Dec/22/link-blog/): short commentary, credit to the author, and "via" for where he found it. [Notes](https://simonwillison.net/2025/Mar/26/notes/) cover what he would once have tweeted. The network of the research session blocked his site, so this comes from search summaries and says nothing about his visual design.

Taken over: credit and "via", untitled notes. Left out: tags, type navigation, a highlights column.

## 1. Blog overview

![List with category and date in parentheses and untitled posts cut to one line](r0002/list.png)

| Entry | List text |
|:--|:--|
| Article | Title (date) |
| Note | First words… (Note · date) |
| Note with media only | "Photo" or "Video" (Note · date) |
| Quote without title | “First words…” (Quote · date) |
| Quote with title | Title (Quote · date) |

On a phone, one line leaves very little text. The alternative keeps one line of text and moves the parentheses below it.

![One line on a phone compared with parentheses on a second line](r0002/phone.png)

- Untitled entries are clipped with CSS (`text-overflow: ellipsis`) so they fit one line at any width. The quotation marks and the parentheses are never clipped. On a phone this leaves only a few words.
- Also cut the text at about 100 characters at build time: screen readers read what is in the page, not what is visible.
- Clipping untitled notes too is an assumption; the decision named long quotes.
- Use `<span lang="…"><q>…</q></span>`: the quotation marks follow the language around the `<q>`.

## 2. Post page: where the metadata goes

The quote's author stays under the quote. Category, date, "via" and the conversation link are combined. A post without a title still gets a visually hidden `h1` and a `<title>` such as "Note, 12 July 2026".

![Current arrangement with date above and source below](r0002/today.png)

### M1. One line above (recommended)

![Metadata in one line above the text](r0002/m1.png)

### M2. One line below

![Metadata in one line below the text](r0002/m2.png)

### M3. Signature under the text

![Metadata as a signature under the text](r0002/m3.png)

## 3. Images and video

![Note with one image](r0002/image.png)

![Note with two images](r0002/images.png)

![Note with a video](r0002/video.png)

The mockups use M1.

Files are stored in the repository, so a copy survives if the platform or account goes away. Images need alt text, and speech in video needs captions. Large video files make the repository and the FTP upload heavier.

## 4. Replies

![Their post in a quote above the reply](r0002/reply.png)

Copy only the post you answer directly, not the whole thread, and remove the copy if its author asks. A thread of your own posts becomes one note.

## Conversation links

A plain link to the original. Reply counts could be added later by the daily build. Storing other people's replies is not proposed.

## Content model

Files stay in `src/pages/blog/`. No `category` means article.

```yaml
# Quote (title optional)
publishDate: "2026-05-02"
category: "quote"
source: { author: "…", url: "…", via: "…" }

# Note copied from elsewhere
publishDate: "2026-03-03"
category: "note"
original: "https://bsky.app/profile/…/post/…"

# Note written here, then shared (added after sharing)
publishDate: "2026-07-12"
category: "note"
discussion: ["https://mastodon.social/@kinoauge/…"]

# Reply
category: "note"
original: "https://bsky.app/profile/…/post/…"
replyTo: { author: "…", url: "…", text: "…" } # the post answered
```

## What implementation touches

| File | Change |
|:--|:--|
| `BlogItem.astro` | Category and date, quotation marks, one-line clipping |
| `PostLayout.astro` / `BaseLayout.astro` | Metadata line; hidden heading and `<title>` for untitled posts |
| `Blockquote.astro` | Reused for quotes and reply context |
| New media component | One or several images; video player |
| `sitemap.astro` | Handle untitled posts, or leave notes out |
| `.pages.yml` | New fields, if posts should be editable there |

## Open questions

1. M1, M2 or M3?
2. On a phone, strictly one line, or parentheses below the text?
3. Should notes appear in the main list (assumed here)?
4. Should a link without a quoted passage count as "Quote"?
