# r0003 Using view transitions better

- **Status:** Proposed
- **Date:** 2027-01-01
- **Design document with live demo:** https://claude.ai/artifact/RVedztLaZkrCWyqTwPT8DE (private to its owner until shared). It has the code for each option.

## Today

Every navigation cross-fades the whole page, and article titles morph between blog list and post.

- Old and new text overlap mid-transition. The menu doubles too when the page language changes.
- A title that wraps differently on the two pages is stretched and doubled.
- Untitled notes and quotes (7 of 27 entries) have no movement of their own.

## Options

| | Option | What it does | Cost |
|---|---|---|---|
| A | Calm base | Header and footer hold still; old content fades out before new fades in | CSS |
| B | Gliding underline | The current-page line in the menu slides | CSS, underline becomes a pseudo-element |
| C | Clean titles | The title travels in its final size and line breaks | CSS, one class on two elements |
| D | Unfolding entries | A note or quote moves from the list and opens into the post | CSS, a wrapper in `PostLayout` |
| E | Direction | The page rises 8px going deeper, settles from above going back | A small inline script |
| F | Titles travel everywhere | The clicked link becomes the next heading, on any list | Script; would replace the per-post names |
| G | Prepare on hover | Speculation rules prerender, Chrome and Edge only | One JSON block; some wasted loads |

**Recommendation:** A, C and D first. Then try B and E on the real site.

Left out: sliding pages, zoom or flip effects, per-letter animation. The lists are text only, so there are no images to morph.

## Support

Transitions between pages: Chrome and Edge 126, Safari 18.2, Firefox 162 (8 December 2026), from [browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14. Older browsers just load the next page. `prefers-reduced-motion` already switches transitions off.

## Tested

A to E built into a scratch copy of the site, F injected into it, in Chromium. Not tested in Firefox, Safari or on a real phone. G not tried.

Pitfall found: a named header or footer also needs `animation: none` on its `::view-transition-group`, or it slides in from its old scroll position.
