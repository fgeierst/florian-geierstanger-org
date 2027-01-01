# r0003 feat(blog): filtering with imported archives

- **Status:** Proposal, nothing built
- **Date:** 2027-01-01
- **Mockups:** [design canvas](https://claude.ai/artifact/NNBfxU1wBQK36oWPcWjXCD) (private; volumes and note texts are made up)

## Problem

`/blog` is one list of all posts. With Twitter and Mastodon archives it grows to thousands of lines, and the few articles disappear between notes.

## Proposals

| | Idea | Gains | Costs |
|---|---|---|---|
| A | A line of words (All, Articles, Notes, Quotes) and a line of years | Familiar, like the main navigation | "All" is still mostly old notes |
| B | `/blog` shows only what was written here; one sentence links to the archive | Blog looks as it does today | Imports are easy to miss |
| C | Runs of notes fold into one line ("23 notes, April to June 2026") | One timeline, no controls | Where to fold needs a rule; lines change as posts arrive |
| D | Archive page as a table: years by kind, with counts | Shows the whole archive at once | A second page |
| E | Search field in the archive, on top of D | The way to find one old post | Needs JavaScript and a search index |

## Recommendation

B for `/blog`, with A's words reading **Writing, Notes, Quotes, Archive**, and D as the Archive page. E later, if wanted.

- **Writing:** articles, quotes and new notes.
- **Notes, Quotes:** only those written here.
- **Archive:** everything, imports included, one page per year and kind.

Each view is a prebuilt page with its own URL and needs no JavaScript. `All` is not needed.

If new notes become frequent enough to bury articles again, add an Articles word.

## To settle before importing

- **Replies and reposts:** suggested: skip reposts (others' words) and, at first, replies (they need the other post, see r0002).
- **Page size:** estimated 1.5 MB of HTML for 5,000 lines, so split by year.
- **Storage:** imports belong outside `src/pages/blog/`, for example in a content collection. `blog.astro` loads every file there twice (module and source).
- **Old posts:** decide whether all of them should be public again.
