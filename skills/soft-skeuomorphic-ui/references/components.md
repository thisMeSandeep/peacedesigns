# Component catalogue

Markup, depth level and states for each component in `assets/soft-ui.css`. Read the entry for the component you're building. For one that isn't listed, use the closest entry together with "Designing a component that isn't here" in SKILL.md.

Depth levels, lowest to highest: **inset** (sunk into the page) → **flat** (on the page) → **edge** (white, hairline, 1px shadow) → **raised** (gradient + highlight + short shadow) → **float** (raised + long diffuse shadow) → **overlay** (white surface, deepest shadow). The **primary** gloss is a raised element painted dark.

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

`ss-card`: white surface, 22px radius, 18px padding, hairline border, two-layer shadow (1px contact + 30px ambient). It sits on the off-white page; that contrast is what makes it look lifted. Inside a card, actions keep their own depth. Don't nest a card inside a card.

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
