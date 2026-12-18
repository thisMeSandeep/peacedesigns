---
name: soft-skeuomorphic-ui
description: Build UI components in the "soft skeuomorphic" style (also called tactile minimalism or neo-skeuomorphism) — pill buttons, glossy dark primary buttons, nav pills and toggles, chips, cards, dropdown menus, floating toolbars, segmented controls, switches, inputs — that look physically lit from above using subtle gradients, a 1px inner highlight, hairline borders and short soft shadows, in plain CSS or Tailwind v3/v4 (including shadcn/ui). Use this skill whenever someone asks for soft, tactile, pressable, glossy, premium-feeling, Apple-like or "3D but minimal" buttons and components, wants a design matched to a screenshot with raised pill buttons on an off-white page, asks to restyle existing components in this look, or mentions soft UI or skeuomorphic buttons, even if they never name the style.
license: MIT
metadata:
  collection: peacedesigns
  version: "1.0.0"
---

# Soft skeuomorphic UI

A restrained, physical look: a flat, minimal layout where every control behaves like a slightly raised object under one light source above the screen. It isn't neumorphism. Neumorphism pushes shapes out of a same-colored background with paired light and dark shadows. Here every element has a clear edge, sits *on* the page, and is lit from the top.

Everything you need is in this folder:

| File | What it is | When to open it |
|---|---|---|
| `assets/soft-ui.css` | The canonical tokens and every component, light and dark | Always: copy it in, or read the section for the part you're building |
| `references/components.md` | Markup, depth level and states for each component | When building a specific component |
| `references/tailwind.md` | v4 preset, v3 plugin, class recipes, shadcn `cva` variants | When the project uses Tailwind |
| `assets/tailwind-v4.css`, `assets/tailwind-v3-plugin.js` | Drop-in Tailwind presets | Tailwind projects |
| `assets/demo.html` | Working reference sheet of every component | To see the target, or to copy a whole pattern |

## The physics: one light, four layers

Every raised control has exactly four layers. If one is missing, the effect falls apart; if any one is overdone, it turns cheesy.

1. **Gradient fill, light at the top**, darker at the bottom: `linear-gradient(180deg, #fff, #e9e9e8)`. It's a ~9% drop in lightness, not more. The surface reads as gently convex.
2. **A 1px inner highlight on the top edge**: `inset 0 1px 0 rgba(255,255,255,.95)`. This is where light catches the bevel. It's the single most important detail, and the one people forget.
3. **A hairline border**: `1px solid rgba(0,0,0,.08)`. It defines the edge without outlining it.
4. **A short, soft drop shadow in two parts**: a 1–2px contact shadow plus a 3–8px ambient one, both at ~8% black. The element sits just above the page; it doesn't hover.

**Pressing reverses the light.** The gradient flips (dark at top), the shadow moves inside (`inset 0 1px 3px`), and the element drops 1px. The user feels the button go in.

## The depth ladder

Each component gets exactly one resting depth, chosen by what it *does*. This hierarchy, more than any one effect, is what makes a page feel coherent.

| Depth | Looks like | Used for |
|---|---|---|
| **Inset** | flat fill + inner shadow, sunk into the page | Text fields, switch and slider tracks, segmented-control wells, progress tracks: things you put something *into* |
| **Flat** | solid `#efefee` fill, no border, no shadow | Tags, labels, hover fills: things that are not actions |
| **Edge** | white fill, hairline, 1px shadow | Navigation pills: actions that move you rather than do something |
| **Raised** | the four layers above | Secondary buttons, icon buttons, utility pills, selects, selected thumbs and chips: things that *do* something |
| **Primary gloss** | raised, but painted near-black (`#404042 → #111`) with a faint white top highlight and a black edge | The single most important action in a region |
| **Float** | raised + a long 18/40px ambient shadow | Floating toolbars, FABs: controls that hover over content |
| **Overlay** | white surface + the deepest shadow | Menus, dialogs, toasts, cards |

Rules that follow from the ladder:
- **Selection lifts.** A selected segment, chip or tab moves *up* a level (flat → raised). It doesn't get darker or colored. The only exception is the switch, which uses a green track because on/off must be unmistakable.
- **The active nav item only changes its text**: darker ink and semibold. No fill, no inversion. That restraint is part of why the look feels calm.
- **Disabled drops to flat.** Something that can't be pressed shouldn't look pressable.
- **One primary per region.** Two glossy black buttons side by side compete; make one of them raised.
- **Don't raise everything.** If a row has ten raised things, most should be flat or edge. Depth only means something next to things that have less of it.

## Exact values

Take these from `assets/soft-ui.css` rather than retyping them; they're listed here so you can recognize and check them.

- **Page** `#f7f7f6` (never pure white: cards need something to lift off). Surface `#ffffff`. Ink `#16171a`. Muted text `#5a5f6b`. Flat fill `#efefee`.
- **Shape:** all controls fully rounded (`border-radius: 999px`); cards 22px; menus 20px; menu items 12px; dialogs 28px; checkboxes 7px.
- **Size:** controls 44px tall (36 small, 52 large); horizontal padding 18px; gap between icon and label 8px; icon buttons are 44px circles; FAB 64px; toolbar buttons 52px.
- **Type:** Inter (or the system UI stack), 15px/500 on controls, 600 on primary and selected items, 16px in inputs. Headlines are tight (`letter-spacing: -0.035em`).
- **Icons:** outline, 24px grid, stroke 1.9, round caps, `currentColor` (Lucide is the native match).
- **Motion:** 120–200ms, `cubic-bezier(.2,.7,.2,1)`, on transform, shadow, filter, background. Everything stops under `prefers-reduced-motion`.
- **Focus:** a 2px `#3b82f6` outline, offset 3px, on `:focus-visible` only.

## Workflow

1. **Look at the project.** Plain HTML/CSS, CSS modules, Tailwind (which version?), shadcn/ui, styled-components? Match what's there. Don't bring Tailwind into a plain CSS project or vice versa.
2. **Install the tokens once.**
   - Plain CSS / CSS modules / CSS-in-JS: copy `assets/soft-ui.css` into the project and import it globally. You can use the `.ss-*` classes directly, or read the tokens (`var(--ss-…)`) from your own component styles.
   - Tailwind: follow `references/tailwind.md` §1.
   - If you can only produce one file (a snippet, an artifact, a CodePen), inline the token blocks plus only the component sections you use.
3. **For each component**, open its entry in `references/components.md`, decide its depth from the ladder, and build it from the existing classes, utilities or tokens. Write new values only for things the stylesheet truly lacks, and when you do, build them from the tokens.
4. **Add every state:** rest, hover, active (pressed), focus-visible, disabled, plus selected or checked where it applies. A soft UI without a pressed state looks like a picture of a button.
5. **Dark mode** comes from the tokens under `.dark`, `.ss-dark` or `[data-theme="dark"]`. Don't write per-component dark overrides. In dark mode the primary gloss inverts to light, raised surfaces become charcoal gradients, and the highlight fades to 9% white.
6. **Check it** with the checklist below. If you can render the page (headless browser, preview tool), look at it in light and dark mode, and at 390px wide.

## Designing a component that isn't here

Work it out the way the existing ones were:

1. **What does it do?** Holds input → inset. Labels or decorates → flat. Navigates → edge. Acts → raised. The most important act → primary. Hovers over content → float. Appears above everything → overlay.
2. **Does it have a moving part?** Then it's a track and a thumb: the track is inset, the thumb is raised (or a light knob). Examples: switch, slider, segmented control, stepper.
3. **Does it have a selected state?** Selection lifts one level. Checked turns primary gloss for small marks (checkbox, radio).
4. **Shape:** controls are pills or circles; containers of content (cards, menus, dialogs, textareas) get a large radius (18–28px), not a pill.
5. **Reuse tokens.** Compose from `--ss-grad-*` and `--ss-elev-*`; never invent a new shadow color or a new gradient direction.

Examples: a **stepper** (− 3 +) is an inset well with two raised round buttons. A **date chip** is a flat tag that lifts when selected. **Pagination** uses edge pills, with the current page in semibold ink. A **file drop zone** is a large inset area (18px radius, dashed hairline) with a raised "Browse" button inside it.

## Colour and brand

The look is neutral on purpose; color would compete with the lighting. If a brand color is required:
- Use it for the **primary gloss** only. Make the gradient from a lighter tint at the top to the brand color at the bottom, add a darker edge, and keep the white top highlight, e.g. `linear-gradient(180deg, #4f8dfd, #2563eb)` with edge `#1d4fd7`. Change `--ss-primary-top`, `--ss-primary-bottom`, `--ss-primary-edge` and `--ss-primary-ink`, and check that the label contrast is at least 4.5:1.
- Optionally warm or cool the neutral ramp slightly (all of `--ss-bg`, `--ss-raise-*`, `--ss-flat` by the same small amount). Keep the page off-white.
- Status colors (green dot, switch on, red for errors and destructive actions) are the only other hues.

## Mistakes that break the look

- **Neumorphism by accident:** paired light and dark outer shadows (`-6px -6px 12px #fff, 6px 6px 12px #ccc`) on an element the same color as the page. Wrong style, poor contrast.
- **Shadows too big or too dark:** a 20px, 25% shadow on a button makes it float like a card. Resting buttons use short shadows at ~8%.
- **A gradient that's too steep**, or one running sideways or bottom-up at rest. It should be a ~9% lightness drop from top to bottom.
- **A missing inner highlight:** without it the button looks muddy instead of lit.
- **Dark or colored borders:** the border is a hairline at 8% opacity, never `#ccc` or a brand color.
- **Pure white page:** raised white controls vanish into it.
- **Faint gray text:** very light gray labels on secondary buttons look elegant but fail contrast. Muted text is `#5a5f6b` (6:1 on white); use ink for anything important.
- **Glows, colored shadows, glassmorphism blur and gradient washes:** a different trend. Keep shadows neutral.
- **Pressed with no inversion:** changing only the color on `:active` loses the tactile feel.
- **Mixed radii:** a 6px-radius button beside pill buttons. Controls are pills.

## Checklist before you hand it over

- [ ] Every raised control has all four layers: gradient, top highlight, hairline, two-part short shadow
- [ ] Every component sits at one depth from the ladder, with only one primary per region
- [ ] Hover, pressed, focus-visible and disabled are all styled; selection lifts
- [ ] Values come from the tokens; there are no stray hex shadows or new gradients
- [ ] Dark mode works by toggling `.dark` alone
- [ ] Text contrast is at least 4.5:1 (muted `#5a5f6b` on white passes); icon buttons have `aria-label`; switches use `role="switch"` + `aria-checked`; tabs use `aria-selected`; menus update `aria-expanded`
- [ ] Touch targets are at least 44px; inputs use 16px text
- [ ] Motion turns off under `prefers-reduced-motion`
- [ ] It still works at 390px wide: rows wrap and nothing scrolls sideways
