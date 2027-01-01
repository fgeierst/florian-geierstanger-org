# r0002 feat(blog): notes, quotes and social post copies

- **Status:** Proposed; list and bar rules decided, reply layout open
- **Date:** 2027-01-01
- **Mockups:** [`r0002/mockups.html`](r0002/mockups.html) (open locally; the images below are taken from it)

## Goal

Add two post kinds next to articles: **Note** (short, never has a title, possibly a copy of a Mastodon, Bluesky or Twitter post) and **Quote** (a passage from a web page with its link, usually without a title). Keep the design minimal and keep one entry per list item. Readers must be able to get to the original conversation. On-site comments are out of scope.

## Decisions

- Notes have no title. Quotes may have one, such as "Quoting …", but mostly do not.
- In the list, quotes are marked by quotation marks.
- Your own writing never looks like a quote, including posts copied from elsewhere.

An earlier round compared a bullet marker, a margin bar and light italics for the list, and a quote-style frame for copied posts. These are dropped; commit `5378a1c` has them.

## Reference: Simon Willison

His blog has [entries, links, quotes and notes](https://simonwillison.net/), and describes [how the link blog works](https://simonwillison.net/2024/Dec/22/link-blog/): short commentary, credit to the author, and "via" for where he found it. [Notes](https://simonwillison.net/2025/Mar/26/notes/) cover what he would once have tweeted. The network of the research session blocked his site, so this comes from search summaries and says nothing about his visual design.

Taken over: credit and "via", untitled notes. Left out: tags, type navigation, a highlights column.

## 1. Blog overview

![List with quotes in quotation marks and notes labelled Note](r0002/list.png)

| Entry | List text |
|:--|:--|
| Article | Title (date) |
| Note | First words (date · Note) |
| Note with media only | "Photo" or "Video" (date · Note) |
| Quote without title | “First words” (date) |
| Quote with title | Title (date) |

Use `<span lang="…"><q>…</q></span>` so that German quotes get „…“ and English ones “…”: the marks follow the language around the `<q>`, not its own. Screen readers often skip quotation marks, so each quote link also starts with a hidden "Quote: ". First words are cut at a word boundary after about 60 characters. "One line" means one list item: long text still wraps on a phone.

## 2. Post pages

The bar means someone else's words. A post without a title shows only its date; it still gets a visually hidden `h1` and a `<title>` such as "Note, 12 July 2026".

![Quote pages with and without a title](r0002/quote.png)

![Note pages, written on the blog and copied from elsewhere](r0002/note.png)

## 3. Images and video

![Note with one image](r0002/image.png)

![Note with two images](r0002/images.png)

![Note with a video](r0002/video.png)

Files are stored in the repository, so a copy survives if the platform or account goes away. Images need alt text, and speech in video needs captions. Large video files make the repository and the FTP upload heavier.

## 4. Replies to someone else's post

![R1: a line naming the person replied to](r0002/r1.png)

![R2: their post in a quote above the reply](r0002/r2.png)

![R3: their post folded behind a summary](r0002/r3.png)

**Recommended: R2**, with R1 where you would rather not copy their post. Copy only the post you answer directly, not the whole thread, and remove the copy if they ask. A thread of your own posts becomes one note.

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
replyTo: { author: "…", url: "…", text: "…" } # without text: R1
```

## What implementation touches

| File | Change |
|:--|:--|
| `BlogItem.astro` | Label, quotation marks, list text for untitled posts |
| `PostLayout.astro` / `BaseLayout.astro` | Hidden heading and `<title>` for untitled posts; source, reply and conversation lines |
| `Blockquote.astro` | Reused for quotes and reply context |
| New media component | One or several images; video player |
| `sitemap.astro` | Handle untitled posts, or leave notes out |
| `.pages.yml` | New fields, if posts should be editable there |

## Open questions

1. Should a titled quote also be in quotation marks in the list? The mockup shows the plain title.
2. R1, R2 or R3 for replies?
3. Should notes appear in the main list (assumed here)?
4. Should a link without a quoted passage count as "Quote"?
