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
| muted | `gray-500` | Dates, captions, labels. `gray-400` fails AA on white (2.53:1), so it isn't used for text |
| card border | `gray-300` | Every card's outline |
| hairline | `gray-100` | Dividers only. Too faint to outline a card, so use it sparingly |
| `accent-base` | `#1eb9c1` | Outlines, links, icons, hover fills |
| `accent-dark` | `#178f95` | Teal text, link hover |
| `accent-light` / `accent-lighter` | `#21ced7` / `#5fdfe6` | Reserved; currently unused |

The teal falls below WCAG AA for body-size text (`accent-base` is 2.40:1 on
white, `accent-dark` 3.89:1). That's an accepted, deliberate choice: the
teal carries the brand. Keep long-form reading in ink and greys, so the
teal stays on short labels, links and outlines.

### Type

**Decision: `system-ui`.** Both `font-sans` and `font-display` resolve to
`system-ui` (San Francisco on Apple devices, Segoe UI on Windows, Roboto on
Android). It has a true light weight everywhere, which this system relies
on, and costs nothing to load. No webfont ships. Identity at display sizes
comes from Eric's lettering (see *Lettering*), not from a loaded typeface.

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
  Every card gets the same `1.5px` border in `gray-300`, link or not, so a
  grid of cards reads evenly. A card that is a link shows it with a teal
  hover and its call to action, not a different border. Dividers keep a
  `1px` hairline.
- Hairlines are `border-gray-100`, for dividers only: on a card they're too
  faint to see. Interactive outlines are `border-accent-base`.
- Radius: `rounded-full` for buttons, tags and icon buttons; `rounded-lg`
  for cards.
- No shadows.

### Icons

[Feather](https://feathericons.com) icons already fit: they're monoline with
round caps. At their default `strokeWidth={2}` they're heavier than the
wordmark relative to their size (8.3% vs 4.3%). Use `strokeWidth={1.5}`.

### Diagrams

Architecture and flow diagrams (the case studies in #10) are drawn like the
wordmark: one line, no mass.

| Trait | Value |
|---|---|
| Ink | `accent-dark` (`#178f95`) for strokes and labels |
| Stroke | `1.5` units at 1:1 scale, one weight for the whole figure |
| Joins and caps | `stroke-linejoin="round"`, `stroke-linecap="round"` |
| Nodes | Outlined rectangles with an 8-unit radius (`rounded-lg`), `fill="none"` |
| Arrows | Open chevrons, stroked, never filled |
| Labels | Real `<text>`, `font-weight` 300, sentence case, `font-family` inherited |
| Never | Fills, shadows, gradients, second colours, bold labels |

Diagrams are **inline SVG**, so the labels stay real, selectable and
indexable text. Each one has `role="img"`, an `aria-labelledby` pointing
at its `<title>` and `<desc>`, and a `viewBox` with `width="100%"` so it
scales to its column. The `<desc>` says in a sentence what the diagram
shows, so a screen reader gets the point, not a list of boxes.

```html
<svg viewBox="0 0 360 80" width="100%" role="img"
     aria-labelledby="dg-title dg-desc"
     fill="none" stroke="#178f95" stroke-width="1.5"
     stroke-linejoin="round" stroke-linecap="round">
  <title id="dg-title">Request flow</title>
  <desc id="dg-desc">A browser request goes to the web app, which reads from the API.</desc>
  <rect x="2" y="20" width="96" height="40" rx="8" />
  <rect x="132" y="20" width="96" height="40" rx="8" />
  <rect x="262" y="20" width="96" height="40" rx="8" />
  <path d="M98 40h32m-6-5 6 5-6 5" />
  <path d="M228 40h32m-6-5 6 5-6 5" />
  <g fill="#178f95" stroke="none" font-size="13" font-weight="300"
     text-anchor="middle">
    <text x="50" y="44">Browser</text>
    <text x="180" y="44">Web app</text>
    <text x="310" y="44">API</text>
  </g>
</svg>
```

Keep work diagrams generic: roles, not internal service names or real
architecture, since those could be IP.

### Lettering

Eric designed every character of the wordmark and has the full alphabet in
the same style. It's part of the identity, not a decoration.

**Waiting on the source.** The letters exist only as an Illustrator `.ai`
file, which can't be uploaded yet. Until it is in the repo:

- don't reverse-engineer the construction from `LogoFull.tsx`; this section
  records it in Eric's own words (stroke-to-height ratio, bowls, ascenders,
  terminals, and how the stroke scales with size) once he supplies it;
- don't draw new words in imitation of the wordmark.

Once the letters are in, they're committed as one SVG per glyph, and the
first use is chosen from: OG images, diagram title lines, or lowercase
display headings. Anything drawn as an image keeps a real-text equivalent
for screen readers and search.

### Motion

- Colour: `transition-colors duration-300`.
- The logo: transform only, linked to scroll; see `app/routes/_index/LogoFlight.tsx`.
- Respect `prefers-reduced-motion`: the logo stays still, and colour changes remain.
- `/projects/ericbdev/triangulation` keeps the original scroll-jacked animation as an
  exercise; it's exempt from these rules.

## Components

Shared class strings for these live in `app/config/ui.ts` (`focusRing`,
`textLink`, `outlineButton`, `iconLink`, `card`, `cardHover`, `tag`,
`pageShell`, `pageTitle`, `sectionTitle`); use them rather than copying classes.

| Component | Classes (core) |
|---|---|
| Outline button | `inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full border-[1.5px] border-accent-base text-accent-dark hover:bg-accent-base hover:text-white transition-colors duration-300` |
| Text link | `text-accent-base hover:text-accent-dark underline underline-offset-2 transition-colors duration-300` |
| Tag | `px-3 py-1 rounded-full border-[1.5px] border-accent-base text-accent-dark text-sm font-medium` |
| Card (container) | `rounded-lg border-[1.5px] border-gray-300 p-6` |
| Highlight card (About) | Card (container), with the figure in `font-display font-light leading-tight text-4xl text-gray-800`, then the line in body text and the role in muted `text-sm` |
| Working knowledge (About skills) | Plain `text-sm text-gray-600` items, no outline or teal, so they sit a tier below the Deep tags |
| Link card (whole card is a link, e.g. "Selected work") | `rounded-lg border-[1.5px] border-gray-300 p-6 hover:border-accent-base` |
| Rich link card (Projects) | Link card, but only the title is the `<a>`, stretched over the card with `after:absolute after:inset-0`; the card draws the focus ring with `has-[:focus-visible]:outline…`, so the link is named by the title, not every tag |
| Kind label (Projects) | Muted `text-sm text-gray-500` above the title: *Work at {company} · {product}*, *Own project* or *This site* |
| Decision (case study) | `border-l-[1.5px] border-accent-base pl-4`, body text: a line, not a panel |
| Icon link | `w-[44px] h-[44px] rounded-full text-accent-base hover:text-accent-dark`, with `aria-label` |
| Focus | `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-base` |
| Skip link | First tab stop, `sr-only` until focused, then an outline button fixed at the top left |

## Tracker

Places where the site doesn't yet match this document. Tick them off as
they're fixed.

- [x] Home hero: outlined pills, light spacing, teal restored (#6).
- [x] Home `h1` and hero icons: light weight, 1.5 stroke (#6).
- [x] **Fonts:** committed to `system-ui`; the dead `fontsource` imports and
  dependencies are gone, and Roboto and Open Sans are out of the font lists (#19).
- [x] About `h1` is `font-light` (`app/routes/about/route.tsx:23`) (#19).
- [x] About `h2`s are `font-light` (`about/route.tsx:55, 81, 122, 131`) (#19).
- [x] About company `h3` is `font-normal` (`about/route.tsx:88`) (#19).
- [x] Projects `h1` is `font-light` (`app/routes/projects/route.tsx:61`) (#19).
- [x] Projects card `h2` is `font-light` (`projects/route.tsx:76`) (#19).
- [x] 404 `h1` is `font-light`, and the eyebrow is sentence case without wide tracking (`app/routes/$.tsx:18-21`) (#19).
- [x] Footer icons: `strokeWidth={1.5}` (`app/components/Footer/index.tsx:44, 53, 62`) (#19).
- [x] About muted labels moved from `gray-400` to `gray-500` for contrast (`about/route.tsx:61, 89, 97, 126`) (#19).
- [ ] Footer text was darkened to `gray-600` for contrast; consider `gray-500` as the muted tone.
- [x] Nav: the active link has a 1.5px teal underline, plus `aria-current="page"` from `NavLink` (`app/components/Header/index.tsx:30-45`) (#19).
- [x] Diagrams: rules and the accessible SVG pattern are recorded above (#19).
- [x] About: highlights as outlined cards with light numerals, and skills in two tiers (Deep tags, plain working knowledge) (#9).
- [x] Projects: link cards with kind labels; case studies with monoline
  figures drawn ~340 units wide for phones (#10).
- [x] Link previews: static 1200×630 cards in the site's light style,
  from `scripts/og-images.mjs` (#10).
- [ ] Brew Map: swap the token diagram for a screenshot once Eric supplies
  one (the live site blocks automated browsers) (#10).
- [ ] Lettering: commit the letters as SVGs and record their construction in
  Eric's words. Waits on the `.ai` source (#19).
