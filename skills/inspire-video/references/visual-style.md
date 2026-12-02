# Visual style specification

## Design intent

A calm, editorial bilingual quote video. The footage is the visual anchor; the caption area is attached directly beneath it so the two read as one panel. Reproduce the visual grammar, not any source app's UI.

## Canvas and themes

- 1080 x 1920 px, 9:16, 30 fps (the file is true 9:16, square pixels).
- **Safe area (mandatory):** WeChat Channels and Douyin scale the video to the screen height on tall phones (9:19.5 to 9:20) and center-crop the sides, losing about 97-108 px per side. Keep every element at least 114 px from the left and right edges (`safe.x` of the profile in `config/platforms.yaml`), at least 190 px from the top and 330 px from the bottom (platform buttons and captions). The layout is top-anchored: the title block starts at a fixed `title_top` (256 px for 9:16; label top edge at about y = 259, so the title is not too high inside WeChat) and everything else stacks below it. The lowest content must end above y = 1590.
- Themes are defined in `video/src/Video.tsx` (`themes`): `light` (soft off-white, default), `mist` (cool light gray-blue), `ivory` (warm parchment), `sage` (soft green) and dark `ink`.
- Select with the manifest `theme` field or `render.py --theme`. Avoid pure white pages, oversaturated colors and gradients.

## Layouts

The manifest `layout` field (or `render.py --layout`) picks the frame. Every layout keeps the same content (title, bilingual synced captions, speaker credit, source, progress bar), the theme, the safe area and both platform profiles, and each one has a matching cover. Code: `video/src/layouts/` (`index.tsx` maps the names; `classic` is `ClassicShort` in `Video.tsx` and the cover in `Cover.tsx`).

| Layout | Look | Use it for |
|---|---|---|
| `classic` (default) | Paper background; title, joined video + caption panel, info card (described in detail below). | Any talk; the safest choice. |
| `backdrop` | Floating glass: the footage as a rounded card over a blurred, glowing copy of itself, captions in a frosted-glass card, everything centered. | Wide stage shots; a soft, polished feed look. |
| `cinema` | The footage fills the screen (crop around `crop_x` / `crop_y`); title on top and captions in the lower third over soft dark scrims. | Single-speaker close-ups only: a 16:9 frame keeps about a third of its width, so group shots get cut off. |
| `quote` | Text-first quote card on paper: a masthead, a huge quotation mark, the caption set very large (English serif italic, Chinese bold serif), the footage only as a square thumbnail beside the byline. | Reflective quotes where the words matter more than the picture. |
| `split` | Two-block poster: the footage fills the top half edge to edge with only a category tag over it; the bottom half is a solid block in the theme accent with the headline, captions and credit in the color that reads on it. | A bold, graphic look; medium shots. |
| `banner` | Near-black three-part frame: headline on a full-width accent band, full-width footage, large centered captions. | The common Douyin style; launches and punchy quotes. |

Layouts on dark grounds (`backdrop`, `cinema`, `split` title, `banner`) use the theme's `bright` accent so the accent stays readable. Covers keep their text inside the middle 3:4 band of a 9:16 cover. Every layout shares one landscape cover (`cover-4x3.png`, `video/src/layouts/Landscape.tsx`): headline band on top, the poster at full width below. Always check a still of `cinema` and `split` for the crop.

## Composition of `classic` (top to bottom)

1. **Title block**: small category label, Chinese headline (bold serif) and English subtitle. The headline and subtitle share one font size (42 px) so they read as a pair. The Chinese headline stays on one line when it fits.
2. **Divider**: a 4 px centered line between the title block and the panel, bright accent in the middle fading out to transparent at both ends, with a faint glow and 26 px (`LINE_GAP`) above and below. The same line repeats after the panel, before the bottom block.
3. **Joined panel**: the video window and the caption area form a single rounded panel (about 24 px radius, 3 px border, soft theme-matched drop shadow) with a square seam and no gap between them.
   - Panel width 852 px. Default `cover` gives a 488 px tall window that crops about 1% of the width of 16:9 footage; `video.fit: "contain"` shows the whole frame (about 477 px tall). `crop_x` / `crop_y` move the crop. Always inspect the crop; never cut off people.
4. **Caption area** directly under the video, auto-height to its text:
   - One sentence (or one clause of a long sentence) per cue, synced to speech, at most 100 English characters. English first, Chinese second, centered.
   - English up to 34 px semibold, Chinese +2 px regular; the size is reduced per cue so text never overflows. Padding about 12 px top and bottom.
   - The space for the tallest cue is reserved so nothing else moves between captions.
5. **Bottom block**: speaker name in English and Chinese (accent color), job title and company, talk title in italics, source / year (never an excerpt time range) under a hairline, and a thin progress bar. With several people, `copy.speakers` are listed side by side and the current speaker (cue `speaker` id) is highlighted.

## Typography

- Chinese: Noto Serif CJK SC / Source Han Serif SC / Songti SC. English: Arial (system).
- Fonts are system fonts, not bundled. On Linux install `fonts-noto-cjk` and check glyph coverage in a still.
- Keep side margins at least 114 px (see the safe area above); keep text at or above 19 px for secondary metadata.
- Never shrink text just to fit a very long cue: split the cue instead.

## What NOT to do

- No karaoke or word-by-word captions, and no large subtitles over the speaker's face.
- Never show two sentences in one cue.
- Do not reproduce app chrome (status bar, tabs, like/share icons, avatars, engagement counters).
- Do not generate text inside images; all text is native text layers.

## Motion

- The layout stays fixed while the video plays. Captions fade in over about 0.1 s; the whole composition fades in and out over about 0.2-0.3 s.
- No bouncing, glitch, particles or flashy transitions.

## Platform profiles

The layout above is the `vertical-9x16` profile (WeChat Channels, Douyin, RedNote, Bilibili). `config/platforms.yaml` defines the others; the compositions read the profile and size themselves from it.

| Profile | Canvas | Safe area | Title top | Notes |
|---|---|---|---|---|
| `vertical-9x16` | 1080 x 1920 px | 114 px left/right, 190 px top, 330 px bottom | 256 px | Default. Tall phones center-crop the sides. |
| `portrait-4x5` | 1080 x 1350 px | 60 px left/right, 90 px top, 150 px bottom | 110 px | LinkedIn and Facebook feed. Compact density: type and gaps about 18% smaller, the caption card limited to 300 px, the video panel takes the remaining height (at least 320 px). Feeds do not crop the sides. |

`square-1x1` and `landscape-16x9` are registered but not supported yet: the stacked layout leaves too little video height at 1:1 and 16:9 needs a side-by-side layout. Rendering them falls back to `portrait-4x5` and `vertical-9x16` with a warning.

Both profiles keep the bilingual captions. Only the geometry and density change, never the content.
