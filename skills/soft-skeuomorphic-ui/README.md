# Soft skeuomorphic UI

Teaches an AI coding agent to build tactile, lit-from-above UI components, and the pages made from them. Every control is a slightly raised object under one light: pill buttons, glossy dark primaries, nav pills, chips, cards, menus, floating toolbars, segmented controls, switches and inputs. The same light carries into the parts pages need: inset wells, stat tiles, raised-capsule bar charts, line charts, tables, sidebars, settings rows, pricing and feature cards.

It starts from components and then shows how to compose them: nesting depth (page → card → well → tile), a depth and colour budget per screen, spacing, and skeletons for landing pages, dashboards, settings, docs, auth and pricing. Works in plain CSS and in Tailwind v3/v4, including shadcn/ui, in light and dark.

Open `assets/demo.html` in a browser to see every component in light and dark mode. `assets/examples/landing.html` and `assets/examples/dashboard.html` are complete pages built only from the components. `assets/examples/showcase.html` is a playable drum machine that adds a knob and a step pad from the same tokens.

## What's inside

```
soft-skeuomorphic-ui/
├── SKILL.md                    the rules: lighting, depth ladder, exact values, workflow, checklist
├── references/
│   ├── components.md           markup, depth and states for each component, from buttons to pricing cards
│   ├── patterns.md             composing components into landing, dashboard, settings, docs, auth, pricing pages
│   └── tailwind.md             v4/v3 setup, class recipes, shadcn cva variants, chart-library settings
└── assets/
    ├── soft-ui.css             canonical tokens + components (light and dark)
    ├── tailwind-v4.css         Tailwind v4 preset (@theme colors + soft-* utilities)
    ├── tailwind-v3-plugin.js   Tailwind v3 plugin with the same names
    ├── demo.html               reference sheet of every component
    └── examples/
        ├── showcase.html       a playable drum machine
        ├── landing.html        a full marketing page
        └── dashboard.html      a full app dashboard
```

## Install

Part of the [peacedesigns](../../README.md) collection.

```bash
npx skills add thisMeSandeep/peacedesigns --skill soft-skeuomorphic-ui
```

Add `-g` to install it for every project, or `-a claude-code` (`cursor`, `codex`, …) to pick an agent. Without the CLI, copy this folder into your agent's skills directory (`~/.claude/skills/` for Claude Code, `.agents/skills/` for most others).

## Use it without an agent

The CSS works on its own:

```html
<link rel="stylesheet" href="soft-ui.css">
<body class="ss-root">
  <button class="ss-btn ss-btn--primary">Get started</button>
  <button class="ss-btn">Preview</button>
  <span class="ss-tag">design</span>
</body>
```

Add `class="dark"` (or `data-theme="dark"`) to any ancestor for dark mode.

Tailwind v4:

```css
@import "tailwindcss";
@import "./tailwind-v4.css";   /* with soft-ui.css beside it */
```

```html
<button class="inline-flex h-11 items-center rounded-full px-[18px] text-[15px] font-semibold
               soft-primary hover:soft-primary-hover active:soft-primary-pressed">Get started</button>
```
