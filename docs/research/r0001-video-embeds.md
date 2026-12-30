# r0001 feat(video): click-to-load embeds and readable transcripts

- **Status:** Done
- **Date:** 2026-12-30
- **Implementation:** `4c640bd` added [`VideoEmbed.astro`](../../src/components/VideoEmbed.astro) and migrated the Vimeo videos on [Transgresiones / Überschreitungen](../../src/pages/tijuana.mdx) and [Kleine Film Einheit](../../src/pages/filmvermittlung/kfe.mdx).

## Recommendation

Show a local poster with a centered, visibly labeled **Play video** button. Load the YouTube or Vimeo iframe only after Play. Keep a link to the provider in the caption and a transcript in ordinary HTML below the video. Short clips use a **Read transcript** disclosure; video-led pages use open text with jump and return links. Reading, opening the disclosure, or following a scene link should never load the player.

The site already provides a 960 px media column and a 640 px reading column at wide widths. Use those, rather than putting a transcript beside a smaller player. The two visual prototypes compared a labeled button in the corner with a centered icon; the recommendation combines the centered position with visible wording. A visible label gives voice-control users something to say, and on pages with several videos a short title can distinguish each target. An icon-only variant still needs user testing. The production caption uses a compact `(YouTube)` or `(Vimeo)` link.

## What the reference pages do

| Reference | Observed in Edge | What to borrow |
|:--|:--|:--|
| Sara Soueidan’s *Practical Accessibility*: [Chapter 1](https://practical-accessibility.today/chapters/introduction/) and [Buttons vs. Links](https://practical-accessibility.today/chapters/buttons-vs-links/) | Vimeo exposes captions and a searchable, timestamped transcript inside the iframe. A cue could be selected while paused. Outside the player, headings, a contents list, code and examples make up an edited lesson. | Headings navigate ideas; timestamps navigate moments. An edited lesson is useful in its own right and is not necessarily a verbatim or descriptive transcript. |
| Deque University: [Interactive Transcripts](https://dequeuniversity.com/class/multimedia-part-1/transcripts/interactive) and [Methods of Presenting Transcripts](https://dequeuniversity.com/class/multimedia-part-1/transcripts/methods-of-presenting) | Able Player wraps native HTML video. “Show transcript” opens a separate scroll area, with auto-scroll enabled in the demo. Selecting a cue at 7.42 s sought to about 7.43 s, highlighted the cue and kept the video paused. The methods lesson also illustrates inline text, a separate page and TED’s interactive transcript. | Deliberate seeking is useful; following and a second scroll area are chiefly useful when watching and reading at the same time. |
| W3C WAI: [Keyboard Compatibility](https://www.w3.org/WAI/perspective-videos/keyboard/) | Able Player’s control is paired with a link below the video to an Audio/Visual transcript on the same page. The text explains, for example, that a mouse falls and no longer works. | Include essential visuals and meaningful sound alongside speech. Inline notes fit the site’s prose column better than two columns. See [WAI’s transcript guidance](https://www.w3.org/WAI/media/av/transcripts/). |

These were browser observations, not audits of the courses’ mobile or assistive-technology behavior.

## Layout, text and player options

| Option | Use when | Tradeoff |
|:--|:--|:--|
| Native `<details>` below the poster | A short clip sits inside a longer article. | One extra action; test browser Find and fragments into closed text. |
| Open transcript with a jump link | A talk or lesson is the main content. | Good for scanning, copying and deep links; long text can push credits or context down. Keep the jump near the player and add a return link. |
| Separate transcript page | A long film or multiple language editions need durable URLs. | Requires a page transition. Label each language link, mark the text’s `lang`, and provide a way back. |
| Synchronized panel | Readers repeatedly follow along or revisit demonstrations. | A panel takes roughly a third of the wide layout and shrinks small details in the video. Stack at narrow widths, retain normal-flow text, and make following opt-in. |

Use plain paragraphs and scene headings, with sparse timestamps when they help. Mark the transcript language independently of the interface. The component accepts trusted local MDX or imported WebVTT at build time; a subtitle-derived transcript preserves speech but does not automatically supply needed visual descriptions. Player captions and applicable audio description are separate requirements ([WCAG time-based media](https://www.w3.org/TR/WCAG22/#time-based-media)).

- **Click-to-load YouTube or Vimeo:** familiar native player controls and provider-hosted video; the site owns the poster and transcript. YouTube still controls playback UI, recommendations and embed availability. Keep a direct watch link. [YouTube embed guidance](https://support.google.com/youtube/answer/171780?hl=en) and [requirements](https://developers.google.com/youtube/terms/required-minimum-functionality?hl=en#overlays-and-frames) explain privacy-enhanced mode, referrers and overlays. Remove the facade when mounting the player; privacy-enhanced mode still connects to YouTube after activation.
- **Able Player with YouTube hosting:** yes, via `data-youtube-id`; the video still comes from a YouTube iframe. The [external transcript demo](https://ableplayer.github.io/ableplayer/demos/youtube4.html) exposed interactive local timed text and Able Player controls. The [YouTube-captions-only demo](https://ableplayer.github.io/ableplayer/demos/youtube1.html) offered captions but did not generate a transcript. Use local WebVTT for transcript generation and caption search; it also enables richer caption presentation. Keep uploads and local files derived from the same reviewed source. An alternate described cut can also be hosted on YouTube. The [local poster demo](https://ableplayer.github.io/ableplayer/demos/youtube7.html) already had YouTube iframes before Play: a poster alone is not a load gate. See [Able Player’s YouTube support and limitations](https://github.com/ableplayer/ableplayer#youtube-support).
- **Able Player with self-hosted video:** gives more control over media and timed text, at the cost of encoding, bandwidth and delivery. Consider it when richer controls matter without a YouTube dependency.
- **Immediate iframe:** makes sense only if preloading on a watch-first page is worth the network and privacy cost. The [lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed) source inspected warmed connections on hover/focus and prepared an early iframe on mobile Safari; a custom poster does not guarantee zero provider requests. The site uses a local wrapper for the explicit load boundary.

## User flows to validate

**Watch:** poster → Play → loading message → player in the reserved space → Play inside the player if autoplay is denied. **Read:** poster → Read transcript or Jump to transcript → headings and descriptive text → Back to video when useful. **Recover:** if loading fails, keep the caption link and transcript available. Restore focus to Play if the removed player had focus; if the reader has moved on, leave their focus and open transcript alone. Without scripts, the caption link and HTML reading route still work. A timeout is uncertainty about readiness, not proof the video was removed.

| Scenario | Task and route | Check for |
|:--|:--|:--|
| Screen reader | Find the video or transcript by heading → activate the disclosure, hear its expanded state → read the scene and its essential visual detail. | Headings and prose work in browse mode; the iframe has a meaningful title; the disclosure does not send focus to the player. Avoid announcing every playback cue. Example: `H` in [NVDA browse mode](https://download.nvaccess.org/documentation/userGuide.html#BrowseMode) moves to the next heading. |
| Keyboard only | Tab to Play → Enter or Space → reach Play/Pause and Captions → Tab out to the caption link and transcript; verify the reverse route too. | Visible focus, no iframe trap, no lost focus when replacing controls, and no Tab stop for every paragraph. Test actual third-party controls, not only the facade. |
| ZoomText or another screen magnifier | Pause in the magnified view → locate a transcript heading → read → return to the still-paused player. | ZoomText Full and Docked magnify a rendered desktop and can pan with pointer or focus; browser zoom changes the CSS viewport and can trigger reflow. Test separately and together. Avoid hiding text in a side panel or obscuring it with a sticky player; return by a labeled link. Check 320 CSS px (or 400% from 1280 px) and 200% text enlargement. See [ZoomText documentation](https://support.freedomscientific.com/support/zoomtextdocumentation/zoomtextguides) and [WCAG Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). |
| Voice control | Choose the right Play button on a two-video page → recover using the platform’s labels or numbers → open the matching transcript if the embed is blocked. | Visible words appear at the start of the accessible name; repeated controls can be told apart. Example: “Click Play video” in [macOS Voice Control](https://support.apple.com/guide/mac-help/use-voice-control-commands-mh40719/mac), or “Show numbers” and “Click seven” if target 7 is shown in [Windows Voice Access](https://support.microsoft.com/en-us/accessibility/windows/voice-access/use-voice-to-interact-with-items-on-the-screen). Test the player’s own speech targets separately. |

Keep readable timestamps separate from any later “Jump to 02:14” button. Add seeking only when users need it. Verify page position, focus, and paused/playing state: [YouTube `seekTo()`](https://developers.google.com/youtube/iframe_api_reference#seekTo) can start playback from a cued state and may round to a keyframe.

## Performance experiment

The lab tested three isolated versions of WAI’s *Keyboard Compatibility* clip (`93UgG72os8M`): an immediate YouTube iframe, a local SVG poster that mounts the same iframe after Play, and eager Able Player 5.1.0 with a local WebVTT excerpt. All used `www.youtube.com`. The two native variants used the IFrame API for measurement; Able Player included its CDN CSS and JS and jQuery 3.7.1 Slim. The fixture code is preserved in Git at `4c640bd` under `docs/video-transcript-performance/`; it is no longer needed in the working tree.

Network in the first eight seconds, before interaction. Values are median (min–max where variable); KiB = 1024 bytes.

| Connection | Variant | All requests | External requests | All transfer (KiB) | External transfer (KiB) |
|:--|:--|--:|--:|--:|--:|
| Unthrottled | Immediate YouTube | 25 (25–26) | 21 | 1,252.2 (1,251.8–1,253.0) | 1,223.4 (1,223.0–1,223.6) |
| Unthrottled | Click to load | 5 | 0 | 29.7 | 0 |
| Unthrottled | Eager Able Player + YouTube | 29 (29–30) | 24 (24–25) | 1,371.1 (1,371.0–1,371.2) | 1,344.6 (1,344.5–1,344.7) |
| Constrained | Immediate YouTube | 25 | 21 | 1,251.7 (1,251.1–1,251.8) | 1,222.9 (1,222.3–1,223.0) |
| Constrained | Click to load | 5 | 0 | 29.7 | 0 |
| Constrained | Eager Able Player + YouTube | 25 | 20 | 1,099.9 (1,099.4–1,100.2) | 1,073.4 (1,073.0–1,073.7) |

| From | Milestone | Unthrottled (ms) | Constrained (ms) |
|:--|:--|--:|--:|
| Navigation | Local poster paint | 108 (88–124) | 372 (360–380) |
| Navigation | Immediate YouTube API ready | 565 (453–1,335) | 5,372 (5,360–5,374) |
| Navigation | Able Player buttons present | 962 (930–1,271) | 6,822 (6,806–6,833) |
| Read transcript | Disclosure feedback proxy | 40 (39–57) | 34 (28–34) |
| Poster Play | Loading feedback proxy | 26 (21–29) | 33 (32–33) |
| Poster Play | YouTube API ready | 655 (554–668) | 5,098 (5,093–5,107) |
| Poster Play | YouTube reported playing | 1,003 (979–1,139) | 6,740 (6,703–6,779) |

The poster used about 98% less transfer than immediate YouTube in the unthrottled window. Opening the disclosure after hover and focus made zero external requests in the one-second observation, kept the poster and summary in place, and left the disclosure open during playback. With scripts off at 320 CSS px, text and the watch link worked; blocking YouTube restored focus to Play. All variants played the clip in their six trials and Able Player exposed the local timed excerpt. The immediate and click-to-load versions emitted no top-document layout-shift entries in these runs; eager Able Player emitted about 0.088 summed shift score while it initialized, a reason to reserve room for the player and its controls. This is not field CLS.

**Method and limits.** There were 18 cold trials, three per combination, with fresh signed-out Playwright 1.66.1 contexts in headless Edge 159.0.4402.72 on an Apple silicon Mac (macOS 27.3), at 1280 × 1000 CSS px and no CPU throttling. CDP disabled HTTP cache; the isolated browser used `--disable-site-isolation-trials` to capture iframe traffic in the page session. The constrained profile was 150 ms latency, 1.6 Mbit/s down and 0.75 Mbit/s up, including localhost. DNS and connection reuse were not controlled. Count HTTP(S) `Network.requestWillBeSent` from navigation through +8 s and sum completed `Network.loadingFinished.encodedDataLength`, with completed redirect hop sizes. Lower bytes under throttling can mean unfinished responses. Read the poster paint from buffered Element Timing and feedback from the second animation-frame callback after activation. YouTube’s `onReady` and `PLAYING` are API signals, not first visible frame or user-perceived wait. This did not measure lazy Able Player, mobile autoplay, first visible playback, or field Core Web Vitals. Provider responses may vary by client, location and time. See [CDP network events](https://chromedevtools.github.io/devtools-protocol/tot/Network/#event-loadingFinished), [Element Timing](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceElementTiming), [YouTube events](https://developers.google.com/youtube/iframe_api_reference#Events), and [web.dev’s facade guidance](https://web.dev/articles/embed-best-practices#replace_embeds_with_facades).

**Reproduction.** Check out `4c640bd` in a separate worktree and serve its root with `python3 -m http.server 8769 --bind 127.0.0.1`. Open `immediate.html`, `poster.html` and `able.html` under `/docs/video-transcript-performance/` over HTTP so the embed has a referrer. Use a fresh context and a cleared Network log for each run. The poster fixture records `play-activated`, `feedback-frame`, `youtube-ready` and `youtube-playing` in `performance.getEntriesByType('mark')`; the buffered Element Timing entry is `local-poster`. In the Able Player fixture, check when the controls appear separately from `AblePlayer.getSingleInstance()?.youTubePlayerReady`.

## Pilot and release checks

Use a short disclosed clip, a longer open transcript, and a two-video page. Test initial load, hover, focus and transcript navigation with a fresh cache and zero provider requests. Check slow/blocked playback, autoplay denial, unavailable embeds, focus restoration, no-JavaScript fallback, 320 CSS px, 200% text, dark mode and forced colors. Try iOS Safari on a real device. Use NVDA with Firefox, VoiceOver with Safari, keyboard-only navigation, ZoomText Full and Docked, macOS Voice Control and Windows Voice Access. The flows describe expected behavior; they were not tested with participants.

Ask people who already use those tools to find an essential visual without playing, start playback with captions and return to a paused scene, and recover from a blocked embed. Compare icon versus visible Play text and open versus disclosed text without coaching. Record independent, prompted or blocked completion, wrong targets, focus loss and panning or place loss. Review the transcript without playing the video: confirm it conveys meaningful names, titles, actions and changes of setting, and that its language label matches the text. Fix blockers and rerun before release. Prefer open text where discovery or fragments fail; pilot click-initialized Able Player only if synchronous following, caption search or richer controls justify it, and measure that build separately. See [WAI on involving users in evaluation](https://www.w3.org/WAI/test-evaluate/involving-users/).
