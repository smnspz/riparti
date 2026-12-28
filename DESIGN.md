---
name: Riparti
description: Leg-by-leg trip splitting on a warm paper itinerary, in exact cents.
colors:
  primary: "oklch(0.46 0.095 180)"
  primary-foreground: "oklch(0.985 0.005 85)"
  paper: "oklch(0.985 0.005 85)"
  ink: "oklch(0.17 0.008 85)"
  card: "oklch(1 0 0)"
  muted: "oklch(0.96 0.005 85)"
  muted-ink: "oklch(0.47 0.008 85)"
  hairline: "oklch(0.9 0.006 85)"
  focus-ring: "oklch(0.55 0.08 180)"
  closing-band: "oklch(0.3 0.055 180)"
  closing-band-ink: "oklch(0.98 0.005 85)"
  closing-band-muted: "oklch(0.85 0.025 180)"
  paper-dark: "oklch(0.155 0.006 85)"
  ink-dark: "oklch(0.97 0.004 85)"
  card-dark: "oklch(0.205 0.006 85)"
  primary-dark: "oklch(0.72 0.1 180)"
  focus-ring-dark: "oklch(0.7 0.07 180)"
  hairline-dark: "oklch(1 0 0 / 12%)"
  route-1: "#0f766e"
  route-2: "#92400e"
  route-3: "#1d4ed8"
  route-4: "#be185d"
  route-5: "#3f6212"
  route-6: "#7c3aed"
  route-1-dark: "#5eead4"
  route-2-dark: "#fbbf24"
  route-3-dark: "#93c5fd"
  route-4-dark: "#f9a8d4"
  route-5-dark: "#bef264"
  route-6-dark: "#c4b5fd"
  route-badge-1: "#0f766e"
  route-badge-2: "#92400e"
  route-badge-3: "#1d4ed8"
  route-badge-4: "#be185d"
  route-badge-5: "#3f6212"
  route-badge-6: "#7c3aed"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6.4vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.8vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body-small:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.03em"
  numeric:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    fontFeature: "tnum"
  lead:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.6vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.6
  base:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-compact:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  label-small:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  micro:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.04em"
  mini:
    fontFamily: "Instrument Sans Variable, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 500
    lineHeight: 1.2
  brand:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  route-title:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.4vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  route-title-compact:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  closing:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.04em"
rounded:
  base: "0.375rem"
  sm: "0.225rem"
  md: "0.3rem"
  xl: "0.525rem"
  control: "0.45rem"
  navigation: "0.4875rem"
  panel: "0.825rem"
  pill: "999px"
spacing:
  "2xs": "0.35rem"
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  "2xl": "3rem"
  section: "clamp(4rem, 9vw, 7rem)"
  gutter: "1.25rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.xl}"
    padding: "0.65rem 1.1rem"
    height: "3rem"
  button-ghost-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "0.65rem 0.15rem"
    height: "3rem"
  nav-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.navigation}"
    padding: "0.35rem 0.8rem"
    height: "2.25rem"
  nav-link:
    textColor: "{colors.muted-ink}"
    height: "2.25rem"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.pill}"
    size: "2.25rem"
  leg-toggle:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "2.75rem"
  leg-badge:
    backgroundColor: "{colors.route-badge-1}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    size: "1.5rem"
  share-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "1rem"
    width: "30rem"
---

# Design System: Riparti

## Overview

**Creative North Star: "The Printed Itinerary"**

Riparti is a printed itinerary that can do arithmetic. The page behaves like a sheet of warm paper: a route is drawn across it, stops are labelled, passengers run as coloured lines beneath, and every amount lands in a ruled column. The interface is the document a group would pass around in the car, not a dashboard floating above it.

The world is deliberately low on chrome. Teal is the ink used for action and confirmation; six route inks identify who rode which leg; hairlines divide rows instead of cards, and numerals are tabular so amounts can be compared down a column. Bricolage Grotesque gives headings and names a compact, slightly mechanical voice; Instrument Sans keeps the explanation plain. Density is table-like and calm, never dashboard-dense.

The marketing site is the same world on warmer stock. It uses a warm paper ground and a deeper teal than the editor, while the editor keeps its neutral ground. That is a surface adaptation for contrast and mood, not a second identity; the type, radii, route palette and exact-cent arithmetic are shared.

**Key Characteristics:**
- Warm paper ground (`oklch(0.985 0.005 85)`) with a deeper itinerary teal for marketing actions; pure white is reserved for the card sheet.
- One continuous route rail with numbered leg badges and a six-colour line cycle, repeated wherever the split has to be explained.
- Bricolage Grotesque display at 600 weight with negative tracking; Instrument Sans body and every amount in tabular figures.
- Hairline rules, a 0.375rem base radius, and full-bleed tinted sheets instead of stacked cards.
- Exact integer-cent arithmetic made visible: a receipt, a comparison ledger and a live route band that all reconcile to the trip total.

## Colors

The palette has two jobs: paper and ink for reading, teal for action, route inks for identity. It is a two-theme system; every neutral has a dark counterpart.

### Primary
- **Deep Itinerary Teal** (`primary`, `oklch(0.46 0.095 180)`): The marketing action colour. Primary buttons, the nav CTA, links, check marks and the active ledger underline. In dark theme it lifts to `primary-dark` so it stays legible on the dark paper.
- **Paper Primary Ink** (`primary-foreground`, `oklch(0.985 0.005 85)`): Text and icon colour on teal. It is the same warm paper as the page ground, so a teal button reads as ink stamped on paper.

### Secondary
The route identity palette. It is the only secondary colour family in the product; there is no decorative accent.

- **Route Teal** (`route-1`, #0f766e; dark `route-1-dark`, #5eead4)
- **Amber Ink** (`route-2`, #92400e; dark #fbbf24)
- **Cobalt** (`route-3`, #1d4ed8; dark #93c5fd)
- **Magenta** (`route-4`, #be185d; dark #f9a8d4)
- **Olive** (`route-5`, #3f6212; dark #bef264)
- **Violet** (`route-6`, #7c3aed; dark #c4b5fd)

Route colours appear only as identity marks: passenger dots, rail segments, numbered leg badges and the share-card avatar. The badge tokens (`route-badge-1` through `route-badge-6`) keep the light values in both themes because they carry white numerals; the line tokens flip to their light variants in dark mode. The badge sequence is fixed: leg 1 gets route 1, leg 2 route 2, and so on.

### Neutral
- **Warm Paper** (`paper`, `oklch(0.985 0.005 85)`): The marketing ground. Dark: `paper-dark`.
- **Ink** (`ink`, `oklch(0.17 0.008 85)`): Headings and body copy. Dark: `ink-dark`.
- **Card White** (`card`, `oklch(1 0 0)`): The share artifact sheet on the site; the standard card surface in the editor. Dark: `card-dark`.
- **Muted Paper** (`muted`, `oklch(0.96 0.005 85)`): Hover ground for icon controls. Dark: `oklch(0.25 0.006 85)`.
- **Muted Ink** (`muted-ink`, `oklch(0.47 0.008 85)`): Leads, captions, table headers and inactive route labels. Dark: `oklch(0.72 0.006 85)`.
- **Hairline** (`hairline`, `oklch(0.9 0.006 85)`): Every 1px rule, border and matrix divider. Dark: `hairline-dark`.
- **Focus Ring** (`focus-ring`, `oklch(0.55 0.08 180)`): 2px outline at 3px offset by default; the dense leg toggle tightens the offset to 2px. Dark: `focus-ring-dark`.
- **Deep Closing Teal** (`closing-band`, `oklch(0.3 0.055 180)`): The closing band's full-bleed ground. Dark: `oklch(0.23 0.045 180)`. Its text is `closing-band-ink`; muted text is `closing-band-muted`.

### Surface adaptation
The editor and the site each declare their own copy of the palette; there is no shared token package yet. The site is intentionally warmer and slightly deeper. Its light ground is warm paper rather than the editor's neutral white, and its light primary is `oklch(0.46 0.095 180)` rather than the editor's `oklch(0.5 0.1 180)`. The dark primary is `oklch(0.72 0.1 180)` on the site and `oklch(0.72 0.11 180)` in the editor. The focus ring is tuned per theme on the site (`oklch(0.55 0.08 180)` light, `oklch(0.7 0.07 180)` dark) while the editor keeps `oklch(0.65 0.08 180)`. Treat the values above as normative for marketing surfaces; do not copy them into the editor or vice versa without rechecking contrast.

### Named Rules
**The Route-as-Spine Rule.** Route identity is carried by a continuous line with stops and numbered legs, never by a decorative map thumbnail, icon row or generic card grid. Interface teal owns action and confirmation; route inks own identity. A route hue never becomes a button, link, focus ring or status colour, and the interface primary never stands in for a passenger's line.

## Typography

**Display Font:** Bricolage Grotesque Variable (with system-ui, sans-serif)
**Body Font:** Instrument Sans Variable (with system-ui, sans-serif)
**Label Font:** Instrument Sans, small and tracked; uppercase only in table heads and closing stop labels.

**Character:** A compact grotesque display over a plain, slightly humanist body. The display face carries the itinerary's editorial voice by tightening tracking as it grows, never by adding weight; the body and every amount stay quiet, even and comparable.

### Hierarchy
- **Display** (600, `clamp(2.5rem, 6.4vw, 4.25rem)`, 0.96, -0.04em): Hero headline only, capped at 14ch (12ch below 640px).
- **Headline** (600, `clamp(2rem, 3.8vw, 3.25rem)`, 1.02, -0.035em): Section titles. The closing band escalates to `clamp(2.25rem, 4.6vw, 3.75rem)` at 0.98 and -0.04em.
- **Title** (600, 1.0625rem, 1.2, -0.01em): Passenger names, ledger names and FAQ summaries; the route-demo title scales this role up to `clamp(1.35rem, 2.4vw, 1.75rem)` at -0.025em.
- **Body** (400, 1.0625rem, 1.65): Section leads, capped at 42rem; running paragraphs drop to 0.9375rem at 1.6.
- **Label** (500, 0.6875–0.75rem, 0.02–0.04em): Table headers, captions and stop labels. Uppercase is reserved for receipt headers and closing stop labels.
- **Numeric** (600, 0.9375rem core, up to 1.75rem for the matrix grand total, tabular): Every euro amount, ledger figure and matrix total.

**Practical steps.** These are the literal sizes the build uses; they are the working ramp behind the roles above.
- **Lead** (400, `clamp(1.0625rem, 1.6vw, 1.2rem)`, 1.6): Hero lead and section introductions.
- **Base** (400/600, 1rem, 1.5): Matrix passenger names, row amounts and mini totals.
- **Body compact** (400, 0.875rem, 1.55): Ledger notes, facts, chat copy and the route note.
- **Label small** (500, 0.8125rem, 1.4): Meta lines, formulas and compact buttons.
- **Micro** (500, 0.6875rem, 0.04em): Table heads, receipt heads, captions and closing stop labels.
- **Mini** (500, 0.625rem, 1.2): Mini route stop labels.
- **Brand** (600, 1.125rem, 1, -0.025em): The wordmark.
- **Route title** (600, `clamp(1.35rem, 2.4vw, 1.75rem)`, 1.1): The route-demo heading; the closing receipt total uses the compact variant `clamp(1.35rem, 2.2vw, 1.75rem)`.
- **Closing** (600, `clamp(2.25rem, 4.6vw, 3.75rem)`, 0.98): The closing-band headline.

### Named Rules
**The Exact-Cents Rule.** Every amount is an integer number of cents rendered as euros with two decimals and set in tabular figures. Receipts and totals right-align; ledger amounts align under their method headers. Never round for display, abbreviate large amounts, or drop the cents; a column that stops summing to the trip total is a typographic failure, not a rounding detail.

## Layout

Content sits in a 64rem (1024px) column with 1.25rem gutters; the sticky header and footer use the same measure. The hero copy is capped at 52rem and the display at 14ch, then 12ch below 640px, so the headline breaks into two or three deliberate lines. Leads cap at 42–44rem; body paragraphs at 42rem.

Vertical rhythm is one section scale, `clamp(4rem, 9vw, 7rem)`, with sections carrying `scroll-margin-top: 5rem` so the sticky header does not cover an anchor. The route band is a tinted full-bleed sheet (5% primary over paper) with 1.5–2rem padding; the share section uses a 4% tint; the closing band uses the deep teal. Full bleed is always a pseudo-element spanning 100vw behind in-column content, never a wider content wrapper.

At 900px and up, explanatory sections split into two columns: exact-cent copy and ledger at 1fr/1.05fr, share copy and card at 0.9fr/1.1fr, FAQ head and list at 0.8fr/1.2fr, with 2–5rem gaps. Below 900px they stack. The route matrix keeps a four-column grid above 640px — name `minmax(7rem, 9rem)`, two equal leg columns, total `minmax(4.5rem, 6rem)` — and reflows below 640px into a two-column name/total row with the two leg cells beneath. The comparison ledger and receipt stay as tables at every width, tightening padding and type rather than becoming cards.

The landing page's section order is owned by its surface brief and is not a global template. What is durable is the 64rem column, the 900px two-column split, the tinted full-bleed sheet, and the table-first density.

The editor is a different shell, not the marketing column: a 320–430px control sidebar beside a fluid map pane, collapsing below 768px into a 52svh map above the scrolling form, with a short-landscape variant that places the editor beside the map instead of stacking it. The 64rem column and section rhythm above belong to the marketing surface; the editor keeps its app-shell density.

## Elevation & Depth

Flat printed surfaces. Depth is tonal, not stacked: full-bleed sheets mix 4–5% primary into the paper; rows are divided by 1px hairlines; the closing band is a solid deep teal. Ordinary cards and sections do not lift. The one deliberate exception is the share artifact, which is a physical card being handed to someone; the editor's map overlays also carry small shadows because they sit over map tiles.

### Shadow Vocabulary
- **Artifact lift** (`0 1px 2px rgb(0 0 0 / 4%), 0 18px 40px -28px rgb(0 0 0 / 28%)`): The share card only.
- **Map marker** (`0 2px 6px rgb(0 0 0 / 35%)`): Editor route-marker badges over map tiles.
- **Fallback chip** (`0 1px 2px rgb(0 0 0 / 10%)`): Editor map fallback label.

### Named Rules
**The Flat-Printed-Surface Rule.** Surfaces are flat at rest and separated by 1px rules. Shadow is reserved for objects that sit above the page — the share card in the marketing surface, map overlays in the editor — never for ordinary sections or cards.

## Shapes

Corners are crisp and small. The system radius is 0.375rem (6px); actions multiply it to 0.525rem (1.4×), the header CTA to 0.4875rem (1.3×), the reset control to 0.45rem (1.2×), and the share card to 0.825rem (2.2×). Anything circular is a control or an identifier: 2.75rem leg-toggle hit areas, 1.5rem leg badges, 2.25rem theme and nav controls, and 999px pills for the share link.

Borders are 1px and literal; the active ledger column uses a 2px inset underline instead of a fill. Dashes mean "not active" or "boundary": an off leg is a dashed neutral track, an on leg is a solid passenger-colour fill; leg columns are separated by a dashed rule. Solid means a continuous route.

Numbered circles are the map vocabulary: 1.5rem badges on the site and 30px marker badges with a 2px white ring in the editor. The number is always the leg index, never decoration.

## Components

### Buttons
- **Shape:** A 3rem-tall action with a 0.525rem radius (1.4× the 0.375rem base), 0.65rem × 1.1rem padding and a 0.5rem icon gap.
- **Primary:** Deep itinerary teal ground with paper foreground, 0.9375rem at 600 weight. Used for "Dividi il tuo viaggio", "Apri Riparti" and the header CTA.
- **Hover / Focus:** Hover deepens the teal with `color-mix(in oklch, var(--primary) 86%, var(--foreground))`; the quiet link turns teal and its arrow moves 2px down. Focus is a 2px focus-ring outline at 3px offset by default, tightened to 2px on the dense leg toggle.
- **Secondary / Ghost:** The hero's "Guarda come funziona" is a quiet link: no fill, ink text at 500 weight, 0.15rem inline padding, a 1rem arrow. The closing band inverts the primary button to paper ground with ink text.
- **Reset control:** A 1px hairline button at 1.2× radius, 2.25rem tall, rising to 2.75rem on coarse pointers.
- **Editor scale:** The editor keeps the compact shadcn control sizes: a 2rem default button at `rounded-lg` (0.3rem), a 1.75rem small and a 2.25rem large variant. The marketing page opts into the larger 3rem action above; do not enlarge the editor controls to match it.

### Navigation
A sticky 64rem header with a hairline bottom border, the route-mark wordmark (1.5rem primary SVG plus "Riparti" in Bricolage at 1.125rem/600/-0.025em), then FAQ, privacy, language, theme and CTA. Links are 0.8125rem muted ink with a 2.25rem minimum height; the CTA uses the primary at a 0.4875rem radius. The theme toggle is a 2.25rem transparent circle that gains a muted ground on hover, growing to 2.75rem below 640px; nav links take a 2.75rem minimum on coarse pointers, and the privacy link drops out below 640px while FAQ stays.

### Cards / Containers
Cards are printed sheets, not floating panels. The editor card is white with a 1px ring at 10% foreground and a 0.525rem radius; the site's share card is white with a 1px hairline border, a 0.825rem radius and the single artifact shadow. Internal padding is 1rem; card headers divide with a 1px rule. Body text and captions inside use 0.875–0.9375rem; card titles use Bricolage.

### Route band (signature)
The itinerary rail is the system's signature: a continuous stop line above a passenger × leg matrix. Each passenger row carries a dot and name in Bricolage, one cell per leg, and a right-aligned total. A cell contains a 2px track behind a 2.75rem (44px) circular toggle with a 1.5rem visual circle. Off is a dashed neutral track and an empty hairline circle; on is a solid passenger-colour fill, a filled circle and a white check, animated with a 480ms `cubic-bezier(0.16, 1, 0.3, 1)` left-to-right reveal. Leg heads carry a 1.5rem numbered badge in the badge token colour with white text, the leg label and its amount. Totals are tabular; the trip total stays visible in the matrix foot. A reset control restores the sample exactly, and one visible `role="alert"` owns the "every leg needs at least one passenger" constraint. On coarse pointers the reset is 2.75rem tall; below 640px the matrix reflows and the rail becomes a single block.

### Comparison ledger
A three-column ruled table (1.15fr / 1fr / 1.15fr) with no card shell. The head is 0.75rem muted ink at 0.03em tracking. The leg-split column is the active one: ink text at 600 with a 2px primary inset underline. The flat-split column stays muted; the leg column is 1.125rem at 600. Rows are separated by hairlines and padded 1.05rem; the total row closes the table. A primary-bordered note and a 0.75rem caption sit beneath.

### Exact-cent receipt
A four-column ruled table (1.1fr / 0.8fr / 0.8fr / 0.9fr) with a tiny uppercase head (0.6875rem, 0.04em), right-aligned amounts in tabular figures, an em dash for a zero share, and a 600-weight total row. Above it, the per-leg formula is set at 0.8125rem muted ink; below it, a primary check line states that the shares sum to the total. The receipt never uses card chrome.

### Share card
A chat-like artifact: white sheet, 1px hairline, 0.825rem radius, artifact shadow. The head holds a 1.75rem route-1 avatar, the sender's name and a muted timestamp; the bubble holds the message, a 999px share-link pill and a mini route summary with three stops, a trip total and one row per passenger. The card is the only lifted object in the marketing surface.

### FAQ disclosure
A native `<details>` list divided by hairlines. Each summary is a 3.5rem-minimum row in Bricolage at 1.0625rem/600 with a 1.1rem plus icon that rotates 45° over 180ms when open. Answers cap at 42rem, use 0.9375rem running text and muted ink.

### FAQ catalogue
The full FAQ page keeps the 64rem column and splits into a 292px index rail beside a reading column above 900px; below that the rail becomes a horizontally scrolling chip row and the answers take the full measure. Groups are numbered 01–05 and entries Q01–Q15 in tabular figures, with the two-digit number in a left gutter and a teal "vedi anche" cross-reference under each answer. The active tab is a white sheet with a 2px primary inset underline, never a side stripe. The page closes on a 4% tinted full-bleed sheet with the app action.

### Closing band
A full-bleed deep-teal band with paper text. The headline uses the display face at up to 3.75rem, the lead is muted teal-paper, and the CTA inverts to paper ground with ink text. A decorative stop rail sits at the foot with 0.6875rem uppercase stop labels and paper dots; it is the route vocabulary in miniature, not a new illustration.

## Do's and Don'ts

### Do:
- **Do** keep the marketing page on warm paper (`oklch(0.985 0.005 85)`); use pure white only for the share card sheet.
- **Do** use interface teal for action and confirmation, and route inks only for identity marks (dots, route lines, leg badges, the share-card avatar); cycle route 1–6 in order.
- **Do** keep every amount in integer cents, formatted as EUR with two decimals and tabular; right-align receipts and totals, align ledger amounts under their method headers, and reconcile every column to the trip total.
- **Do** set headings and passenger names in Bricolage Grotesque at 600, with negative tracking only at display and headline sizes.
- **Do** build with 1px hairlines, the 0.375rem base radius and the 1.2×–2.2× radius multipliers; keep pills for controls and badges.
- **Do** give leg toggles a 2.75rem (44px) hit area around a 1.5rem visual circle, and keep them keyboard-operable with `aria-pressed`.
- **Do** keep the trip total visible while a passenger is toggled, and use one visible `role="alert"` for the at-least-one-rider constraint.
- **Do** bleed tinted sheets to 100vw with a pseudo-element while content stays in the 64rem column.
- **Do** reserve uppercase micro-labels for table headers and closing stop labels, at 0.6875–0.75rem with 0.02–0.04em tracking.

### Don't:
- **Don't** use route inks for buttons, links, focus rings or validation; they are identity colours, not UI states.
- **Don't** lift ordinary cards or sections with shadows; only the share artifact and editor map overlays sit above the page.
- **Don't** replace the numbered leg badge with an unnumbered dot or icon; the number is the leg's map reference and the key to the matrix.
- **Don't** round, abbreviate or centre amounts; no proportional figures in tables, no missing cents, no hyphen where a zero share belongs (use an em dash).
- **Don't** place the route rail inside a card shell; the rail is the surface, not a widget inside one.
- **Don't** use route hues as large section grounds; they are line, dot and badge fills.
- **Don't** add a second accent family for marketing; the six route inks are the only secondary palette.
- **Don't** copy the site's deeper primary into the editor, or the editor's neutral ground into the site, without rechecking contrast.
- **Don't** use panel radii above 0.825rem; pills are the only fully round shapes.
