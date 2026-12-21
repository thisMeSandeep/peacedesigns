# Composition patterns

How the components combine into sections and whole pages. Read this whenever you build more than one component, or any full page. The components are in `components.md`. `assets/examples/landing.html` and `assets/examples/dashboard.html` are two complete pages built only from them.

## Contents
1. The grammar: rules that hold on every page
2. Landing page
3. Dashboard
4. Settings
5. List and detail
6. Docs and articles
7. Auth and onboarding
8. Pricing page
9. Responsive rules
10. Page review

---

## 1. The grammar

### One canvas: the off-white page
Every page, marketing or app, sits on `--ss-bg`. Cards are the objects resting on it. There is no white "sheet" wrapping the app and no coloured section backgrounds: a soft page is a table with things on it. Sections are separated by space, never by background bands.

### Depth alternates as you nest
Write the nesting down before you build a screen. It should always alternate:

```
page (off-white)
└─ card (white, hairline, soft long shadow)
   └─ well (inset: flat fill, inner shadow)
      └─ tile / bar / knob (raised again)
```

Two lifted levels touching (a card directly inside a card, a tile on a card) look stacked and heavy; two inset levels touching look like a hole in a hole. If you need another level, go one step the other way.

### The depth budget
Depth only means something next to things that have less of it. At page scale:

- **Per card:** one primary at most, and no more than about three raised controls. Everything else is quiet, flat or edge.
- **Repeated controls go quiet.** Row actions in tables and lists are quiet icon buttons; filter chips are flat tags that lift only when selected. A single exception in a list (one "Retry" on a failed row) is fine, because it is the exception.
- **Navigation stays at edge depth.** Nav pills and the current sidebar item are white with a 1px shadow; they never become raised or glossy.
- **Float is rare.** One floating thing per screen: a toolbar with its FAB, a save bar, or the showcase shell. Never two.
- **Count the gloss.** Glossy dark surfaces per screen: one primary per region, the highlighted bar in a chart, small badges, and on a marketing page the closing band. If a screen has more than three large glossy things, demote some to raised.

### One light source
Every shadow falls down; every highlight sits on a top edge; every pressed state flips the gradient. Don't rotate the light for variety, don't add coloured or glowing shadows, and don't mix in glass blur. That consistency is what makes a whole page feel like one physical object.

### Colour budget
The look is neutral. Everything coloured on a screen should be one of:
1. **State:** status tags, deltas, dots, a switch that's on, the warning progress fill.
2. **Data:** chart series, swatches, meter segments. Prefer ink and grey first; add blue, amber and green only when series must be told apart.
3. **Identity:** logos, tinted avatars.

The loud moment on a page is made of light and depth, not colour: the glossy band, the showcase floating over the hero. If something is coloured for decoration (a tinted section, coloured headings, a coloured icon on every feature), make it neutral.

### Spacing rhythm

| Gap | Marketing | App |
|---|---|---|
| Between sections | 72–128px (`ss-section`) | – |
| Section head → content | 36–56px (`ss-head` margin) | – |
| Page header → first block | – | 28px |
| Between cards | 16px | 16px |
| Card padding | 18–20px; feature and price cards 8px around a well | 18–20px; chart cards 8px around a well |
| Inside a group (label → control, title → desc) | 4–8px | 4–8px |
| Between groups in a card | 18–24px | 18–22px |

Shadows need room. Leave at least 16px between cards so their ambient shadows don't merge into a grey smear, and at least 8px around a well inside a card.

### Density
Soft UI is roomy on purpose: controls stay 44px (36px small) in apps too, table rows are 54px, list rows 56px. Don't shrink controls to fit more on a screen; show less, or move secondary data into a well or a second tab. Marketing uses larger type (`ss-display`, `ss-h1`, `ss-lead`) and lg buttons in the hero and band.

---

## 2. Landing page

```
header (sticky, page colour): brand · nav pills ········ theme · Log in · [Primary]
hero (centred):  announce pill
                 DISPLAY HEADLINE (2 balanced lines)
                 lead (≤ 580px)
                 [Primary lg →] [Raised lg]
                 micro reassurance line
                 ┌ showcase: raised device shell, real product UI inside ┐
                 └ floating toolbar + FAB over its bottom edge            ┘
logo strip: "Trusted by …" + 5 muted wordmarks
features: split head (eyebrow + h1 left, lead right)
          bento: [feature span-4][feature span-2] / [span-2][span-2][span-2]
proof: quote card | stats (2×2 big numbers, no cards)
pricing: centred head + Monthly/Yearly seg → 3 price cards (featured middle)
FAQ: centred h1 → boxed accordions ≤ 760px
band: glossy primary slab · h1 · lead · [Raised lg][Quiet lg]
footer: brand + line | 3 link columns / © · status dot
```

Rules:
- **Hero:** one sentence of outcome in the headline, 1–2 sentences of how in the lead, exactly two buttons (primary + raised secondary). The showcase is the hero's depth: it's the one float on the first screen, so the nav and hero controls stay at their normal depth.
- **Showcase content:** real-looking UI made of the components (sidebar with an edge-depth current item, a flush list card with checkboxes, tags and avatars). The floating toolbar and FAB over its bottom edge show off the style's signature layer. Mark it `aria-hidden="true" inert`.
- **Feature visuals:** each `ss-feature__visual` is a well holding one small real thing: raised tiles on a board, a timer knob with a play button, a search field with a menu, two switch rows on tiles, a status pill with a progress bar. One idea per card; captions are a title and one line.
- **Proof:** one strong quote in a card beats a carousel. Stats sit directly on the page with no cards.
- **The band is the loud moment.** Use it once, at the end. Inside it the main button is a plain raised button (it reads as a light key on a dark slab), the second is quiet.
- **One announce pill** at most, and no banner above the header: the header itself stays quiet.

---

## 3. Dashboard

```
┌ page colour ───────────────────────────────────────────────────────┐
│ sidebar │ crumbs                                                    │
│ brand   │ H2 Store overview                [7d|30d|90d] ◐ [Export][+ New] │
│ search  │ desc · updated 4 min ago                                  │
│ ▢ Overview ← edge │ [KPI][KPI][KPI][KPI]                            │
│ ▢ Orders  24      │ [chart card 2fr: head + well(plot + tiles)][goals 1fr]│
│ Channels          │ [table card, flush: title + filter tags / table]│
│ ■ Online  812     │ [list card][bars card: well][empty-state card] │
│ Settings · Help   │                                                 │
│ (LO) Lena Ortiz   │                                                 │
└────────────────────────────────────────────────────────────────────┘
```

Rules:
- **Sidebar** sits on the page colour with a hairline on its right. The current item is edge depth; nothing in the sidebar is raised except the user row's quiet icon button on hover.
- **Page header:** crumbs, `ss-h2` title, `ss-desc` with scope and freshness. Controls on the right: a period `ss-seg`, raised secondary actions, one primary.
- **KPI cards:** icon + label, `ss-metric` with a delta, one quiet piece of data (spark bars with the latest in ink, a small progress bar, or two status tags). Same structure and height across the row.
- **Chart card:** `ss-card--tight`; a head with title, metric, delta and legend (12px inner padding); then a well holding the plot and, below it, stat tiles that double as the legend. The marker on the line is a raised knob; the tooltip is the light data tooltip.
- **Goals or usage card:** label/value rows over progress bars (warning fill near a limit, with a note in warning ink), a meter for composition, one raised block button.
- **Table card:** flush; title + count tag + filter tags on one row; the table inside 8px padding so its flat header band floats in the card.
- **Third row:** a list card (tinted avatars, amounts, one raised "Retry"), a bar chart in a well (the highlighted day glossy), and an empty state in a well.
- **Loading:** skeletons in the shape of each card, never a page-level spinner.
- **Mobile:** below 900px the sidebar becomes a drawer behind a raised menu button in a sticky top bar.

---

## 4. Settings

```
H2 Settings
ss-seg: General · Members · Billing · Notifications     (or a sidebar when there are more than 6)

Group title (ss-h3) + ss-desc                 ← 32–40px between groups
┌ ss-card ss-card--flush ss-rows ──────────────────────────┐
│ Label                                        (switch)    │
│ description                                              │
├──────────────────────────────────────────────────────────┤
│ Label                               [ inset field      ] │  ss-setting--field
└──────────────────────────────────────────────────────────┘

Danger zone (ss-h3) → card with one row: "Delete workspace" + ss-btn--danger-text
                  ( Unsaved changes   Discard  (Save) )   ← ss-savebar, only while dirty
```

Rules:
- One card per group of settings; the content column is about 720px, left-aligned with the title.
- Switches apply immediately and confirm with a toast; fields need the save bar.
- The danger zone comes last. Its trigger is a raised button with red text; the confirm dialog names the thing being deleted, and its confirm button is the red gloss (`ss-btn--danger`) labelled with the verb.

---

## 5. List and detail

- **List page:** title + count tag; on the right a small search field, a raised "Filter" utility button that opens a popover, and the primary "New". Below, a flush table card or list card. Pagination at the bottom right: a muted "1–20 of 248" and two raised icon buttons (or edge pills for page numbers, with the current page in semibold ink).
- **Detail:** a right-side drawer at overlay depth (white, 28px radius on its left corners, 8px from the viewport edge, `--ss-elev-overlay`), or a full page with crumbs. Header: title, status tag, quiet close button. Body: an `ss-seg` for tabs, then label/value pairs (13px muted label, 15px ink value). Footer: quiet Cancel and the primary action.
- **Bulk selection:** checkboxes in the first column; when rows are selected, a floating toolbar (`ss-toolbar`) appears at the bottom centre with the count and actions. That toolbar is the screen's one float.

---

## 6. Docs and articles

```
header (ss-header, sticky)
┌ sidebar (sticky) ┬ content ──────────────────────────┬ on this page ┐
│ group labels     │ crumbs                            │ ss-toc       │
│ ss-side-item …   │ article.ss-prose (≤ 68ch)         │              │
│                  │   h1, lead, h2…, ss-code,         │              │
│                  │   ss-command, ss-callout          │              │
│                  │ prev / next: two a.ss-card        │              │
└──────────────────┴───────────────────────────────────┴──────────────┘
```

- Columns `240px minmax(0, 1fr) 200px`, 48px gap. The TOC hides below 1100px, the sidebar below 860px.
- Docs are the quietest pages in the system: no gloss except the header's primary button, wells only for code, one callout per section at most.
- Prev/next are two interactive cards with an `ss-micro` "Previous"/"Next" and an `ss-h4` title.

---

## 7. Auth and onboarding

- **Auth:** one card (max 380px, 24px padding) centred on the page. Brand, `ss-h2` title, `ss-desc`, inset fields, a primary block button, `ss-or`, raised block buttons for SSO, then an `ss-micro` link line. Nothing else on the page except an optional small footer.
- **Onboarding:** the same card, 480–560px, with one question per step. Choices are interactive cards with an icon tile, title and description; the selected one gets a 1px ink border and a check in a glossy circle (selection lifts). A step indicator on top: small edge pills joined by a hairline, the current one in semibold ink. Back (quiet) and Continue (primary) at the bottom.

---

## 8. Pricing page

- Centred head with an `ss-seg` Monthly/Yearly toggle; show the saving in the yearly segment.
- Three price cards in `ss-grid ss-grid--fit`; the featured one in the middle with `ss-price--featured`, a glossy "Most popular" badge and the only primary button.
- A comparison table below: flush card, `ss-table`, group rows in `ss-small` ink, success-ink checks, muted dashes for "not included".
- Then FAQ, then the band.

---

## 9. Responsive rules

- Design at 390px and 1440px; check 768px and 1024px.
- `ss-grid` and `ss-bento` collapse by themselves; two-column app rows (`2fr 1fr`) become one column below about 1180px.
- Nav pills hide below 860px into the raised menu button; keep the primary CTA visible. Sidebars become a drawer below 900px.
- Tables scroll inside their card (`ss-table-wrap`); the page never scrolls sideways.
- Controls are already 44px, so touch works without changes; don't shrink them on phones. Small buttons grow their hit area through padding or a wrapping label.
- Shadows on a phone: keep them. Reduce the gap between cards to 12px at most, never to zero, or the shadows merge.
- The showcase in a hero drops its sidebar below 760px and keeps the list and the floating toolbar.

---

## 10. Page review

Before handing over a page, check:
- [ ] The nesting alternates (page → card → well → tile) and nothing raised sits directly on something raised
- [ ] The depth budget holds: one primary per region, one float per screen, repeated row actions quiet
- [ ] All shadows fall down from one light; no coloured shadows, glows or glass blur
- [ ] The colour budget holds: every coloured thing is state, data or identity
- [ ] Spacing is tight inside groups and loose between them; cards are at least 16px apart
- [ ] Series colours match across chart, legend, tiles, swatches and table
- [ ] Every region has a loading and an empty state
- [ ] It works in light and dark by toggling `.dark` alone, and at 390px wide with no sideways scroll
