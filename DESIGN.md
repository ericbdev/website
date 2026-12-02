# ericbdev.com design

The site should feel like the wordmark: light, rounded, drawn with a single
line, and comfortable with empty space. Most decisions below are checked
against one question: **would this sit naturally next to the logo?**

Dense blocks don't. Heavy bold headings, filled panels and tight stacks of
text read as *mass*. The mark is *line*.

## The wordmark

Measured from `app/components/Logo/LogoFull.tsx` (viewBox 370 × 120):

| Trait | Measurement | What it implies for the UI |
|---|---|---|
| Monoline stroke | ~5.2 units on a 120-unit mark (4.3% of height). That's 2.6px in the header, 3.6px in the mobile hero and 5.2px in the desktop hero | Lines, not fills. One consistent line weight per context |
| Stroke vs x-height | 5.2 / 52 ≈ 0.10. That's the proportion of a *light* (300) text weight | Display type is light, never bold |
| Geometry | `e`, `c` and the bowls of `b`/`d` are near-perfect circles. `v` is a rounded U | Round things: pills, circular icon buttons, soft card corners |
| Terminals | Flat, square cuts on the stems | Rounded doesn't mean bubbly. Keep edges crisp and corners moderate |
| Proportions | x-height is 43% of the mark; `b` and `d` stems run the full height (ascenders ≈ 2.3 × x-height) | Lots of vertical air. Generous line-height and spacing |
| Case | All lowercase | Avoid shouting: no all-caps headings, and use letter-spacing sparingly |
| Colour | Single ink (`currentColor`, black) | Ink for text; teal only as an accent line |

## Principles

1. **Line over mass.** Prefer borders, outlines and underlines to fills.
   A filled teal surface should only ever appear as a hover state.
2. **Light type.** Display sizes use light (300); body uses normal (400).
   Medium (500) is the ceiling, for short labels. Bold (700) isn't part of
   the system.
3. **Round, not soft.** Interactive things that you press are pills or
   circles (`rounded-full`). Containers get a gentle radius (`rounded-lg`).
   No drop shadows: they add mass.
4. **Air is a feature.** When in doubt, add space instead of a divider,
   and a divider instead of a box.
5. **One accent.** Teal marks what's interactive or important. Everything
   else is ink and greys.
6. **The logo is the motion.** The logo flight is the site's one signature
   animation. Everything else is limited to colour transitions.

## Tokens

### Colour

| Token | Value | Use |
|---|---|---|
| ink | `black` / `gray-800` | Headings, the wordmark |
| body | `gray-600`, `gray-700` | Paragraphs |
| muted | `gray-400`–`gray-500` | Dates, captions, footer |
| hairline | `gray-100` | Card borders, dividers |
| `accent-base` | `#1eb9c1` | Outlines, links, icons, hover fills |
| `accent-dark` | `#178f95` | Teal text, link hover |
| `accent-light` / `accent-lighter` | `#21ced7` / `#5fdfe6` | Reserved; currently unused |

The teal falls below WCAG AA for body-size text (`accent-base` is 2.40:1 on
white, `accent-dark` 3.89:1). That's an accepted, deliberate choice: the
teal carries the brand. Keep long-form reading in ink and greys, so the
teal stays on short labels, links and outlines.

### Type

**Current reality:** `app/root.tsx` imports Roboto and Open Sans from
`fontsource`, but the Remix compiler doesn't bundle those CSS imports, so no
`@font-face` ships. The live site renders in **`system-ui`** (San Francisco
on Apple devices, Segoe UI on Windows). Both have true light weights, which
is what this system relies on. See the open decision in the tracker.

| Role | Size | Weight | Notes |
|---|---|---|---|
| Display (`h1`) | `text-4xl` → `md:text-5xl` (home); `text-5xl` → `md:text-6xl` (pages) | `font-light` | `leading-tight` |
| Section (`h2`) | `text-2xl` | `font-light` | `text-accent-dark` is fine |
| Subsection (`h3`) | `text-xl` | `font-normal` | |
| Lead | `text-lg` → `md:text-xl` | `font-normal` | `leading-relaxed`, `max-w-[42ch]` |
| Body | `text-base` | `font-normal` | `leading-relaxed`, max ~65ch |
| Label / tag | `text-sm` | `font-medium` at most | Never uppercase |

### Space

- Sections: `py-12` minimum, `py-16` for page-level rhythm.
- Between a heading and its content: `mt-3` to `mt-6`. Between groups: `mt-10`.
- Prefer `gap-*` in flex/grid over stacked margins.

### Shape and line

- Small outlined elements (pill buttons, tags) use a slightly heavier
  `border-[1.5px]`, so they hold their own beside the wordmark's stroke.
  Cards that are links get the same `1.5px`, in `gray-300`, so they read
  as something to press. Plain containers and dividers keep a `1px` hairline.
- Hairlines are `border-gray-100`; interactive outlines are `border-accent-base`.
- Radius: `rounded-full` for buttons, tags and icon buttons; `rounded-lg`
  for cards.
- No shadows.

### Icons

[Feather](https://feathericons.com) icons already fit: they're monoline with
round caps. At their default `strokeWidth={2}` they're heavier than the
wordmark relative to their size (8.3% vs 4.3%). Use `strokeWidth={1.5}`.

### Motion

- Colour: `transition-colors duration-300`.
- The logo: transform only, linked to scroll; see `app/routes/_index/LogoFlight.tsx`.
- Respect `prefers-reduced-motion`: the logo stays still, and colour changes remain.
- `/projects/ericbdev/triangulation` keeps the original scroll-jacked animation as an
  exercise; it's exempt from these rules.

## Components

| Component | Classes (core) |
|---|---|
| Outline button | `inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full border-[1.5px] border-accent-base text-accent-dark hover:bg-accent-base hover:text-white transition-colors duration-300` |
| Text link | `text-accent-base hover:text-accent-dark underline underline-offset-2 transition-colors duration-300` |
| Tag | `px-3 py-1 rounded-full border-[1.5px] border-accent-base text-accent-dark text-sm font-medium` |
| Card (container) | `rounded-lg border border-gray-100 p-6` |
| Link card (whole card is a link, e.g. "Selected work") | `rounded-lg border-[1.5px] border-gray-300 p-6 hover:border-accent-base` |
| Icon link | `w-[44px] h-[44px] rounded-full text-accent-base hover:text-accent-dark`, with `aria-label` |
| Focus | `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-base` |

## Tracker

Places where the site doesn't yet match this document. Tick them off as
they're fixed.

- [x] Home hero: outlined pills, light spacing, teal restored (#6).
- [x] Home `h1` and hero icons: light weight, 1.5 stroke (#6).
- [ ] **Fonts: decide and make it real.** Either remove the dead
  `fontsource` imports from `app/root.tsx` and commit to `system-ui`, or
  load a typeface through `links` (e.g. a geometric sans with a true 300,
  whose round bowls echo the wordmark). Until then, `font-display` and
  `font-sans` both resolve to `system-ui`.
- [ ] About `h1` is `text-6xl font-bold` → `font-light` (`app/routes/about/route.tsx:188`).
- [ ] About `h2`s are `font-bold` → `font-light` (`about/route.tsx:220, 246, 287, 298`).
- [ ] About company `h3` is `font-bold` → `font-normal` (`about/route.tsx:253`).
- [ ] Projects `h1` is `text-6xl font-bold` → `font-light` (`app/routes/projects/route.tsx:59`).
- [ ] Projects card `h2` is `font-bold` → `font-light` (`projects/route.tsx:74`).
- [ ] 404 `h1` is `font-bold`, and the eyebrow is `uppercase tracking-widest` → light, sentence case (`app/routes/$.tsx:18-21`).
- [ ] Footer icons: `strokeWidth={1.5}` (`app/components/Footer/index.tsx:44, 53, 62`).
- [ ] Footer text was darkened to `gray-600` for contrast in #11; consider `gray-500` as the muted tone.
- [ ] Nav: no active state. Use a teal underline (line, not a pill fill), plus `aria-current` (#10).
