# Soft skeuomorphic UI

Teaches an AI coding agent to build tactile, lit-from-above UI components: pill buttons, glossy dark primaries, nav pills and toggles, chips, cards, menus, floating toolbars, segmented controls, switches and inputs. Works in plain CSS and in Tailwind v3/v4, including shadcn/ui.

Open `assets/demo.html` in a browser to see every component in light and dark mode.

## What's inside

```
soft-skeuomorphic-ui/
├── SKILL.md                    the rules: lighting, depth ladder, exact values, workflow, checklist
├── references/
│   ├── components.md           markup, depth and states for each component
│   └── tailwind.md             v4/v3 setup, class recipes, shadcn cva variants
└── assets/
    ├── soft-ui.css             canonical tokens + components (light and dark)
    ├── tailwind-v4.css         Tailwind v4 preset (@theme colors + soft-* utilities)
    ├── tailwind-v3-plugin.js   Tailwind v3 plugin with the same names
    └── demo.html               reference sheet of every component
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
