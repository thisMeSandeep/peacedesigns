# Component catalogue

Markup, depth level and states for each component in `assets/soft-ui.css`. Read the entry for the component you're building. For one that isn't listed, use the closest entry together with "Designing a component that isn't here" in SKILL.md.

Depth levels, lowest to highest: **inset** (sunk into the page) → **flat** (on the page) → **edge** (white, hairline, 1px shadow) → **raised** (gradient + highlight + short shadow) → **card** (white surface, soft long shadow) → **float** (raised + long diffuse shadow) → **overlay** (white surface, deepest shadow). The **primary** gloss is a raised element painted dark.

## Contents
- Buttons: primary, secondary, quiet, icon, sizes, disabled
- Pills: nav pill, utility pill, status pill
- Tags and chips
- Navigation bar and nav toggle
- Dropdown menu
- Card
- Floating action bar and FAB
- Segmented control and tabs
- Switch
- Checkbox and radio
- Range slider
- Text field, search, textarea, select
- Badge, tooltip, progress, toast, dialog, avatar
- Icons

Page building blocks (sections 9–15 of `soft-ui.css`):
- Layout and type: container, section, stack, row, grid, type scale, links
- Wells and tiles: the depth nesting inside cards
- Labels: status tags, delta, dots, key caps, eyebrow, announce pill, icon tile, avatars
- More buttons and fields: destructive, help text, small search field
- Navigation: sticky header, brand, sidebar, breadcrumbs
- Collections: list, table, accordion
- Data display: metric, stat tile, bars, plot, meter, legend, chart rules
- App blocks: skeleton, spinner, empty state, callout, settings rows, save bar, or divider, code, prose, on-this-page list
- Page blocks: section head, hero, showcase, logo strip, feature card, bento, stats, quote, pricing, band, footer

---

## Buttons

| Variant | Class | Depth | When |
|---|---|---|---|
| Primary | `ss-btn ss-btn--primary` | primary gloss | The one action that matters in a region (Get started, Save, Create project) |
| Secondary | `ss-btn` | raised | Everything else that is clearly a button |
| Utility | `ss-btn ss-btn--muted` | raised, muted text | Overflow and filter triggers ("More", "Filter", "Sort") |
| Quiet | `ss-btn ss-btn--quiet` | none until hover | Low-stakes actions beside a primary (Cancel, Skip) |
| Icon | add `ss-btn--icon` | as its variant | Search, menu, close. Always give it `aria-label` |

```html
<button class="ss-btn ss-btn--primary">
  Get started
  <svg class="ss-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
</button>
<button class="ss-btn">Preview</button>
<button class="ss-btn ss-btn--quiet">Cancel</button>
<button class="ss-btn ss-btn--icon" aria-label="Search">…svg…</button>
```

States: **hover** brightens slightly and lengthens the shadow; **active** moves the button down 1px, flips the gradient and moves the shadow inside; **focus-visible** shows a 2px blue outline offset by 3px; **disabled** loses all depth (flat fill, muted text, 70% opacity). It can't be pressed, so it shouldn't look pressable. `.is-pressed` forces the pressed look for toggles and documentation.

Sizes: `ss-btn--sm` 36px, default 44px, `ss-btn--lg` 52px. `ss-btn--block` makes it full width. On touch screens, keep small buttons inside a 44px tappable area.

## Pills

**Nav pill** (`ss-pill`), edge depth: white, hairline border, 1px shadow, muted text. The current page gets darker, semibold text and **no other change**. That restraint is part of the look; don't fill or invert it.

```html
<a class="ss-pill" href="/" aria-current="page">Overview</a>
<a class="ss-pill" href="/projects">Projects</a>
```

**Utility pill**: `ss-btn ss-btn--muted`, raised. It sits beside nav pills, and the extra depth tells the user it opens something instead of navigating.

**Status pill** (`ss-status` + `ss-dot`), raised but static: no hover, no press, `cursor: default`. Use it for live counts and presence.

```html
<span class="ss-status"><span class="ss-dot"></span>3 online</span>
```

## Tags and chips

`ss-tag`, flat: solid `--ss-flat` fill, no border, no shadow, 36px tall, regular weight. Tags are labels, not actions, so they stay quiet. When tags work as filters, use `<button class="ss-tag" aria-pressed="false">`: the pressed one **lifts** to raised and goes semibold. Selection lifts; it doesn't darken.

```html
<button class="ss-tag" aria-pressed="true">design</button>
<button class="ss-tag" aria-pressed="false">research</button>
<span class="ss-tag">archived <svg class="ss-icon" …>x</svg></span>
```

## Navigation bar and nav toggle

`ss-nav` is a wrapping flex row with a hairline bottom border, on the page background (not a white bar). Order: logo → nav pills → utility pill(s) → flexible spacer → status → icon buttons (search, menu).

The menu toggle is a raised round icon button with a three-line icon (`<path d="M4 7h16M4 12h16M4 17h16"/>`). Give it `aria-expanded` and `aria-controls`, and update `aria-expanded` when the menu opens.

```html
<nav class="ss-nav" aria-label="Main">
  <svg …logo…></svg>
  <a class="ss-pill" href="/" aria-current="page">Overview</a>
  <a class="ss-pill" href="/projects">Projects</a>
  <button class="ss-btn ss-btn--muted">More <svg class="ss-icon" style="width:15px">…chevron…</svg></button>
  <div style="flex:1"></div>
  <span class="ss-status"><span class="ss-dot"></span>All changes synced</span>
  <button class="ss-btn ss-btn--icon" aria-label="Search">…</button>
  <button class="ss-btn ss-btn--icon" aria-label="Open menu" aria-expanded="false" aria-controls="menu">
    <svg class="ss-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
  </button>
</nav>
```

On narrow screens, let the row wrap, or collapse the nav pills into the menu. Don't let it scroll sideways by accident.

## Dropdown menu

`ss-menu`, overlay depth: white, 20px radius, 8px padding, hairline, deep shadow. Items are `ss-menu-item`: 44px rows, 12px radius, a 20px outline icon then the label, flat hover fill. Separate groups with `<hr class="ss-menu-sep">`. Position it 6–8px below its trigger, right-aligned to it.

```html
<div class="ss-menu" id="menu" role="menu">
  <button class="ss-menu-item" role="menuitem"><svg class="ss-icon">…</svg>Profile</button>
  <button class="ss-menu-item" role="menuitem"><svg class="ss-icon">…</svg>Settings</button>
  <hr class="ss-menu-sep">
  <button class="ss-menu-item" role="menuitem"><svg class="ss-icon">…</svg>Dark mode</button>
</div>
```

Close it on outside click and on Escape, and return focus to the toggle.

## Card

`ss-card`: white surface, 22px radius, 18px padding, hairline border, two-layer shadow (1px contact + 30px ambient). It sits on the off-white page; that contrast is what makes it look lifted. Inside a card, actions keep their own depth. Don't nest a card inside a card: for a second level, use an inset `ss-well` (see "Wells and tiles").

## Floating action bar and FAB

`ss-toolbar`, float depth: a raised pill with an 18px/40px ambient shadow. Children are 52px round transparent buttons with 21px icons; hover gives a flat fill, and a toggled button (`aria-pressed="true"`) fills its icon in ink (bookmark, pin). For a "like" toggle you may color it `--ss-danger`. Secondary actions in the bar can use `color: var(--ss-muted)`.

`ss-btn ss-fab`: a separate 64px raised circle with the same float shadow and a 26px plus icon, 18px to the right of the bar. The bar groups actions on the current item; the FAB creates something new.

```html
<div class="ss-toolbar" role="toolbar" aria-label="Document actions">
  <button aria-label="Edit">…</button>
  <button aria-label="Bookmark" aria-pressed="false">…bookmark…</button>
  <button aria-label="Share">…</button>
</div>
<button class="ss-btn ss-fab" aria-label="New document">…plus…</button>
```

## Segmented control and tabs

`ss-seg`: an inset well (flat fill, inner shadow, 4px padding) holding transparent 38px segments. The selected segment becomes a **raised thumb** (gradient + highlight + small shadow) with ink text. Use `role="tablist"`/`role="tab"` + `aria-selected` for tabs, or `aria-pressed` for a toggle group.

```html
<div class="ss-seg" role="tablist" aria-label="Layout">
  <button role="tab" aria-selected="true">Grid</button>
  <button role="tab" aria-selected="false">Masonry</button>
  <button role="tab" aria-selected="false">List</button>
</div>
```

## Switch

`<button class="ss-switch" role="switch" aria-checked="false">`, 52×30. The track is inset; the knob is a light raised circle (always light, in both themes). On: the track fills `--ss-on` green and the knob moves 22px. Label it with `aria-labelledby` pointing at visible text.

## Checkbox and radio

Native inputs with `ss-check` / `ss-radio`: 22px, raised when off; **glossy primary when checked**, with a white check or dot. Wrap each in `<label class="ss-choice">` so the row is 44px tall and the text is clickable.

```html
<label class="ss-choice"><input type="checkbox" class="ss-check" checked> Email updates</label>
<label class="ss-choice"><input type="radio" name="plan" class="ss-radio"> Personal</label>
```

## Range slider

`<input type="range" class="ss-range">`: an 8px inset track and a 24px light knob. To fill the track up to the knob, set `style="--_p: 40%"` and update it on `input`:
`range.addEventListener('input', () => range.style.setProperty('--_p', range.value + '%'))` (for a 0–100 range; otherwise convert to a percentage).

## Fields

Fields are **inset**: you type into them, so they sink. `ss-field`: 44px, fully rounded, flat fill, inner shadow, 16px text (stops iOS zooming on focus), muted placeholder. Focus turns the fill white and adds a soft 3px blue ring. `aria-invalid="true"` gives a red border.

```html
<label class="ss-label" for="q">Search</label>
<div class="ss-field-wrap">
  <svg class="ss-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg>
  <input id="q" type="search" class="ss-field" placeholder="Search files">
</div>
<textarea class="ss-field" rows="4"></textarea>   <!-- 18px radius, not a pill -->
```

**Select** (`ss-select`) is the exception: it opens something, so it's a raised trigger with a chevron, like a utility pill, not an inset field.

## Feedback and overlays

- **Badge** `ss-badge`: 20px glossy-primary capsule, 12px semibold. Place it inside a button after the label.
- **Tooltip** `ss-tooltip`: glossy primary, 10px radius, 13px text. Use dark tips on a light page; they invert automatically in dark mode.
- **Progress** `ss-progress > span[style="--value:64%"]`: an inset track with a glossy-primary fill. Add `role="progressbar"` and the `aria-value*` attributes.
- **Toast** `ss-toast`: an overlay-depth pill with a status icon, message and an optional small secondary button (Undo) at the end.
- **Dialog** `<dialog class="ss-dialog">`: overlay depth, 28px radius, 24px padding, blurred dim backdrop. Put actions in an equal-width grid: quiet or secondary on the left, primary on the right.
- **Avatar** `ss-avatar`: a 44px flat circle with initials, or an `<img>`, plus a 2px surface ring.

## Icons

Use outline icons on a 24px grid: Lucide is the native match (Heroicons outline or Tabler also work). Stroke 1.9 (1.75 at 26px and up), round caps and joins, `currentColor`. Sizes: 18px in buttons and pills, 20px in icon buttons and menus, 21px in the toolbar, 26px in the FAB, 15px for chevrons. Never use emoji or filled icon sets. The one exception is a toggled state (bookmarked, pinned, liked), which fills its icon.

---

# Page building blocks

Everything below composes the controls above into pages. `references/patterns.md` explains how to combine them; `assets/examples/landing.html` and `assets/examples/dashboard.html` are complete pages built only from these classes.

## Layout and type

- **Layout:** `ss-container` (max 1200px plus gutters), `ss-section` (72–128px vertical padding; adjacent sections don't double it), `ss-stack` / `ss-row` (column or wrapping row, gap from `--gap`), `ss-grid` (auto-fill columns, minimum from `--min`, default 280px; add `ss-grid--fit` so a few items stretch across the row), `ss-spacer`, `ss-divider`, `ss-sr` (visually hidden).
- **Type:** headlines are heavy and tight, supporting text is grey.

  | Class | Size / weight | Use |
  |---|---|---|
  | `ss-display` | 40–72px / 700, −0.045em | Hero headline, once per page |
  | `ss-h1` | 30–48px / 700, −0.035em | Section headings |
  | `ss-h2` | 22–28px / 600 | App page titles, band headings |
  | `ss-h3` | 18px / 600 | Dialog and group titles |
  | `ss-h4` | 15px / 600 | Card titles, list titles |
  | `ss-lead` | 16–19px, muted | The paragraph under a heading |
  | `ss-body` | 15px/1.65, `--ss-ink-2` | Long copy |
  | `ss-desc` / `ss-small` / `ss-micro` | 14 / 13 / 12px, muted | Descriptions, meta, captions |

  Helpers: `ss-muted`, `ss-num` (tabular numbers), `ss-mono`, `ss-clamp-1`.
- **Links:** `ss-link` is ink with a faint underline that darkens on hover; `ss-link--plain` is a grey link with no underline ("View all", footer). `ss-nudge` on an arrow icon slides it 2px forward when its button or link is hovered: use it on forward-moving actions only.
- **Focus:** every link, button and summary inside `.ss-root` gets the 2px blue outline on `:focus-visible`.

## Wells and tiles: depth inside a card

Depth alternates as you nest: **page → card → inset well → raised tile**. This is the soft version of "one level per container", and it's what makes a dense dashboard still read as physical.

- **Well** `ss-well`: flat fill, inner shadow, hairline, 16px radius, 16px padding. It holds charts, previews, code, empty states and groups of tiles: anything you look *into*. `ss-well--center` centres its content with a 200px minimum height.
- **Tile** `ss-tile`: a small raised block (12px radius) that sits *in* a well: stat tiles, task tiles in a board, mini setting rows in a marketing visual. Never put a tile directly on a card; without the well under it, it's just a second card.
- **Card variants:** `ss-card--tight` (8px padding, for a card whose body is a well), `ss-card--flush` (no padding, for lists and tables), `a.ss-card` / `ss-card--interactive` (lifts 1px and lengthens its shadow on hover, settles back on press). `ss-card-head` puts a title block left and controls right.

```html
<section class="ss-card ss-card--tight">
  <div class="ss-card-head" style="padding:10px 12px 16px">…title, metric, legend…</div>
  <div class="ss-well">
    …ss-plot or ss-bars…
    <div class="ss-grid ss-grid--fit" style="--min:130px;--gap:8px;margin-top:16px">
      <div class="ss-tile"><div class="ss-stat__label"><span class="ss-swatch"></span>Online</div><div class="ss-stat__value">$29.6k</div></div>
    </div>
  </div>
</section>
```

## Labels

- **Status tag** `ss-tag ss-tag--sm` + `--success`, `--warning`, `--danger`, `--info`: flat, tinted fill, status ink text (all at least 5:1). Labels never rise. A leading `<span class="ss-dot"></span>` becomes a 6px dot in the tag's colour. `--outline` is a white edge-depth tag for plan names ("Pro"). Never white text on a solid colour.
- **Delta** `ss-delta`: the change beside a metric (`+12.4%`), success tint; `--down` danger; `--flat` grey. Pick the colour by meaning, not sign: a rising refund rate is `--down`.
- **Dots** `ss-dot` + `--warning`, `--danger`, `--muted`; `--live` adds a slow pulse (one live thing per screen).
- **Key cap** `ss-kbd`: a 22px raised key with a heavier bottom edge, one per key. Use it in search fields, menus and tooltips.
- **Eyebrow** `ss-eyebrow`: a small static edge pill above a section heading, with an optional 14px icon.
- **Announce pill** `ss-announce`: a link pill above a hero headline: `ss-badge` + message + nudging arrow. It rises to raised on hover and sinks on press. One per page.
- **Icon tile** `ss-icon-tile`: a raised rounded square like an app icon (32 / 40 / 52px with `--sm` / default / `--lg`). `--primary` paints it with the gloss (use once per group, for the featured item). `--tint` is a flat tinted tile (`--_bg` + `--_c`) for event types in activity lists.
- **Avatars:** `ss-avatar--sm` (32px) and `--lg` (52px); tint one with `style="--_bg:var(--ss-tint-info);--_c:var(--ss-info-ink)"`, keeping each person's hue consistent. Stack them in `ss-avatars` (6px overlap, a surface ring between).

## More buttons and fields

- **Destructive** `ss-btn ss-btn--danger`: the gloss in red (white text ≥ 4.6:1). Only for the confirm button of a delete dialog, labelled with the verb ("Delete project"). The trigger that opens that dialog is `ss-btn ss-btn--danger-text`: an ordinary raised button with red text, so a settings page doesn't shout.
- **Help text** `ss-help` under a field; `ss-help--error` with `aria-invalid="true"` on the field and `aria-describedby` pointing at the message.
- **Small field** `ss-field ss-field--sm`: 36px (44px on touch), for sidebar search and table filters. In an `ss-field-wrap`, the icon shrinks to 16px and an `ss-kbd` after the input sits at the right end.

## Navigation

- **Sticky header** `<header class="ss-header"><nav class="ss-nav ss-container">`: sits on the page colour with no border until scrolled; toggle `.is-scrolled` once `scrollY > 8`. Put the nav pills in `ss-nav__links` (hidden below 860px; move them into the menu). Order: brand, nav pills, spacer, quiet icon button (theme or search), quiet "Log in", primary CTA.
- **Brand** `ss-brand`: mark + 17px/700 wordmark. `ss-mark` is a placeholder mark (a glossy tile with a sunken dot); replace it with the real logo.
- **Sidebar** `ss-sidebar` (256px, on the page colour, a hairline on its right edge): `ss-side-item` rows are 40px (44 on touch), 18px icon, muted 14.5px text; hover gives a flat fill; **the current item rises to edge depth** (white, hairline, 1px shadow) with semibold ink, the same as a nav pill. `ss-sidebar__label` heads a group; `ss-side-item__count` is a right-aligned count; an `ss-swatch` replaces the icon for projects or channels. Order: brand, small search field with ⌘K, main items, labelled groups, spacer, settings and help, then the user row.
- **Breadcrumbs** `ss-crumbs`: an `<ol>` of muted links with faint `/` separators; the current page is ink with `aria-current="page"`. It sits above the page title.

## Collections

- **List** `ss-list`: rows of at least 56px separated by hairlines: a leading avatar or icon tile, `ss-list__main` with `ss-list__title` over `ss-list__meta`, then a trailing amount, tag or small raised button. `--inset` adds 18px side padding for lists inside a flush card.
- **Table** `ss-table` in `ss-table-wrap` (scrolls sideways inside its card). The header is a **flat rounded band** (labels are flat, 12.5px muted); body rows are 54px with hairlines between. `.ss-num` right-aligns numbers; `.ss-cell-strong` is the row's name in ink. `--hover` adds a faint row hover. No vertical lines, no zebra stripes; status as tinted tags; row actions as a quiet small icon button in the last column, headed by `<span class="ss-sr">Actions</span>`. Put it in a flush card with the title row above and 8px padding around the table so the header band floats inside the card.
- **Accordion** `<details class="ss-acc"><summary>…</summary><div>…</div></details>`: hairline rows; the chevron sits in a small **raised round button** that flips on open and presses in when clicked. Height animates where supported. `--boxed` makes each item its own white edge-depth card with a 10px gap: use it on the off-white page. Cap FAQ columns at about 760px.

## Data display

- **Metric** `ss-metric` > `ss-metric__value` (26–32px/600, tabular) + `ss-delta`, optionally `ss-metric__unit`.
- **Stat tile** `ss-tile` > `ss-stat__label` (12.5px muted, optional swatch first) + `ss-stat__value` (17px/600, a `<small>` for units). Tiles live in a well.
- **KPI card:** a card with an icon + label row, an `ss-metric` with a delta, and one quiet piece of data: `ss-bars ss-bars--spark` (32px, flat bars with the latest in ink), an `ss-progress--sm`, or two status tags. Every KPI in a row has the same structure.
- **Bars** `ss-bars` (`--h` height, `--gap`, `--r` radius): each `<span style="--v:64%">` is a **raised capsule** standing in a well; the bar that matters (`.is-on` or `aria-current`) is the glossy primary. `ss-bars--color` paints them as colour gloss from `--_c`. Hovering one dims the rest. Label with `ss-axis` (one label per bar) and give the container `role="img"` plus an `aria-label` that states the takeaway.
- **Plot** `ss-plot` for line and area charts, inside a well:
  - `ss-plot__y` holds HTML y labels; `ss-plot__area` holds an `<svg class="ss-chart" viewBox="0 0 100 100" preserveAspectRatio="none">`; `ss-axis ss-axis--spread` holds the x labels. HTML labels never stretch with the SVG.
  - Paths: `.grid` (horizontal hairlines), `.line` (2.25px, colour from `--_c`), `.dash` (a second or forecast series), `.area` (7% fill under the first series). Strokes use `vector-effect: non-scaling-stroke`, so they stay crisp at any size.
  - `ss-plot__dot` is a small raised knob with the series colour inside, positioned with `left`/`top` percentages; `ss-plot__rule` is a dashed hover line. A light `ss-tooltip--data` (overlay surface: date in `ss-micro`, then swatch + label + bold value) sits above the dot.
- **Meter** `ss-meter`: an inset track holding glossy segments, each `<span style="--value:38%;--_c:var(--ss-c1)">`, followed by an `ss-legend`.
- **Progress colours:** `ss-progress--success`, `--warning` (near a limit, with an `ss-micro` note in `--ss-warning-ink`), `--danger`; `ss-progress--sm` is 6px for table cells.
- **Legend** `ss-legend` + `ss-swatch` (10px, 3px radius, colour from `--_c`).
- **Chart rules:**
  - Series colours in order: `--ss-c1` ink, `--ss-c2` grey, `--ss-c3` blue, `--ss-c4` amber, `--ss-c5` green. Most charts need only the first two or three; at most five.
  - The neutral look holds in charts too: one series in ink with the rest grey reads better here than a rainbow. Colour earns its place when series must be told apart at a glance.
  - Horizontal gridlines only, no axis lines, 12px muted tick labels, markers only on hover or at the latest value.
  - Keep a series' colour the same in the chart, legend, tiles, sidebar swatches and table.

## App blocks

- **Skeleton** `ss-skeleton`: a flat pill with a slow shimmer; size it like the content it replaces (circle for avatars, 12px lines at varying widths). **Spinner** `ss-spinner`: a 16px ring, always next to text ("Syncing 24 files…"). Use skeletons, not spinners, for page loads.
- **Empty state** `ss-empty`, inside a well with `padding:0`: a large icon tile, an `ss-h4` that names what's missing, an `ss-desc` saying what will appear, and one small action (primary or raised). Never leave a region blank.
- **Callout** `ss-callout`: a flat tinted note with an 18px icon: info (default), `--warning`, `--danger`, `--neutral`. One or two sentences.
- **Settings rows** `ss-card ss-card--flush ss-rows` > `ss-setting`: `ss-setting__label` over `ss-setting__desc` on the left, the control on the right, hairlines between, 18×20 padding. `ss-setting--field` gives a text field a 320px column. Field rows stack when the card is narrower than 520px, switch rows only below 340px (a container query, so give `ss-rows` a real width). One card per group of settings, never one per setting.
- **Save bar** `ss-savebar`: a floating raised pill (float depth) stuck 16px from the bottom of the viewport: "Unsaved changes", quiet small "Discard", primary small "Save". Render it only while the form is dirty; switches that apply instantly confirm with a toast instead.
- **Or divider** `ss-or` between password login and SSO buttons.
- **Command** `ss-command`: an inset pill holding one mono line with a faint `$` prompt and a quiet small "Copy" button that turns into "Copied" for 1.5s.
- **Code block** `<pre class="ss-code"><code>`: an inset well, mono 13/1.7. Token classes `.k` keyword, `.f` function or tag, `.s` string, `.a` attribute, `.c` comment use the status inks, so highlighting stays in the family.
- **Prose** `ss-prose`: long-form docs and articles at 68ch, 16px/1.7 in `--ss-ink-2`, ink headings, underlined links, flat inline code.
- **On this page** `ss-toc`: muted links on a 1px rule; the current section (`aria-current="true"`) gets a 2px ink rule and ink text.

## Page blocks

- **Section head** `ss-head`: centred eyebrow, `ss-h1`, `ss-lead` (max 560px) and optional controls (a segmented Monthly/Yearly toggle). `--left` left-aligns it; `--split` puts the heading left and the lead right, aligned to the bottom.
- **Hero** `ss-hero` > `ss-hero__inner`: announce pill, `ss-display`, `ss-lead`, `ss-hero__actions` (primary lg + raised lg), an `ss-micro` reassurance line. Follow it with the showcase.
- **Showcase** `ss-showcase` > `ss-showcase__screen`: a raised device shell at float depth (30px radius, 10px padding) holding a screen on the page colour. Inside, build real-looking product UI from the components: a sidebar, a list card, a floating toolbar and FAB over the bottom. Mark it `aria-hidden="true" inert`.
- **Logo strip** `ss-logos`: muted wordmarks under a small "Trusted by…" line. Use customers' real logos with permission, or text wordmarks; never invented logos presented as real customers.
- **Feature card** `ss-feature` > `ss-feature__visual` (an inset well, 210px minimum, holding a small real visual built from components: tiles, a switch row, a timer knob) + `ss-feature__body` (`ss-h4` + one `ss-desc` line). `a.ss-feature` lifts on hover.
- **Bento** `ss-bento`: a 6-column grid; children span 2 by default, `ss-span-3` or `ss-span-4` for wider ones. Good rows: 4+2, then 2+2+2. Collapses to 2 columns below 900px and 1 below 640px.
- **Stats** `ss-stats`: big numbers (34–44px/700, tabular) with a muted line under each. No cards, no icons.
- **Quote** `<figure class="ss-card ss-quote">`: a 20–27px/500 quote and an avatar + name + role row.
- **Pricing** `ss-price`: a card whose top `ss-price__top` is an **inset well** holding `ss-price__name` (with a badge), `ss-price__amount` (`<s>` old price, a 44px `<strong>`, a unit), a one-line `ss-desc` and the full-width CTA. An `ss-checks` list follows below the well (`.is-off` for missing features). The featured plan adds `ss-price--featured` (float shadow) and is the only one with a primary CTA; the others use raised buttons. Put them in `ss-grid ss-grid--fit`.
- **Band** `ss-band`: the closing call to action, painted in the primary gloss at 32px radius: the page's loud moment, used once. Inside it, the main button is a plain raised `ss-btn` (light on the dark band) and the second is `ss-btn--quiet`. In dark mode the band inverts to the light gloss, like the primary button.
- **Footer** `<footer class="ss-footer"><div class="ss-container">`: brand and one line on the left, up to three link columns (`h4` + list), then `ss-footer__base` with the copyright and a status dot.

