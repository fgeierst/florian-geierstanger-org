# florian.geierstanger.org

- Live site: https://florian.geierstanger.org
- Build with [Astro](https://docs.astro.build/)


## [pnpm](https://pnpm.io) Commands

- Install dependencies: `pnpm install`
- Start local dev server: `pnpm dev`
- Build for production: `pnpm build`
- Start a local server to serve *dist/* folder: `pnpm preview`




## Notes and quotes

Posts live in `src/pages/blog/`. Without a `category` a post is an article. Notes have no `title`, quotes can have one.

```yaml
---
publishDate: "2027-01-31"
layout: "../../layouts/PostLayout.astro"
lang: "en" # language of the post, "de" if left out
category: "note" # or "quote"

via: { name: "…", url: "https://…" } # quote: where you found it
original: "https://bsky.app/…" # note copied from elsewhere
discussion: ["https://mastodon.social/@…"] # written here, then shared
replyTo: # the post you answer
  author: "…"
  url: "https://…"
  text: "…"
---
```

- Quoted words go into `<Blockquote author="…" url="…" lang="…">`, which needs an `.mdx` file.
- Images: Markdown syntax, or `<Gallery images={[{ src, alt }]} />` for a grid with links to the full files.
- Video: `<video controls src="…">` with a `<track kind="captions">` for speech, or `VideoEmbed` for YouTube and Vimeo.

The blog list filters by All, Articles, Notes and Quotes, and shows the latest 25 posts until a year is chosen. Each view is a page of its own, such as `/blog/notes/2024/`.
