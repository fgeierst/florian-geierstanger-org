# r0003 feat(blog): filter by kind and year

- **Status:** Done
- **Date:** 2027-01-01
- **Mockups:** [design canvas](https://claude.ai/artifact/NNBfxU1wBQK36oWPcWjXCD) (private; volumes and note texts are made up)

## Problem

`/blog` was one list of all posts. With Twitter and Mastodon archives it would grow to thousands of lines.

## Decisions

- **Filter:** one line of words: All, Articles, Notes, Quotes.
- **Years:** a plain customizable select (`appearance: base-select`). "Latest" shows the newest 25 posts and has no count; each year shows all its posts, with the count in parentheses.
- **Layout:** one line. The select is on the right; on phones it follows the words after a dot.
- **URLs:** every view is a prebuilt page, such as `/blog/notes/2024/`.
- **Without a page load:** choosing a year swaps the list in place, so that arrowing through the options does not navigate (WCAG 3.2.2). Without JavaScript, year links replace the select.
- **Browsers without `base-select`** show their own select.

Other ideas (writing first, folded runs, a year table, search) are on the canvas.

## To settle before importing archives

- **Replies and reposts:** suggested: skip reposts (others' words) and, at first, replies (they need the other post, see r0002).
- **Page size:** a busy year can be several hundred lines.
- **Storage:** imports belong outside `src/pages/blog/`, for example in a content collection. The list loads every file there twice (module and source).
- **Articles** may get buried under All; the Articles word is the way to them.
- **Old posts:** decide whether all of them should be public again.
