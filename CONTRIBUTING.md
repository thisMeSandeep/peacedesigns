# Adding a skill to peacedesigns

Every skill in the collection follows the same shape, so people know what they're getting and agents know where to look.

## Layout

```
skills/<skill-name>/
├── SKILL.md            required: frontmatter + the rules of the style
├── README.md           for humans browsing GitHub: what it is, how to install, a tiny example
├── references/         longer docs the agent opens only when needed
│   ├── components.md   markup, depth or role, and states for each component
│   └── tailwind.md     setup and class recipes (if the style supports Tailwind)
└── assets/
    ├── <style>.css     the canonical tokens + components, light and dark
    ├── demo.html       a reference sheet of every component, opens offline
    └── …               Tailwind presets or other drop-in files
```

Start a new one with:

```bash
npx skills init skills/<skill-name>
```

## SKILL.md

- **`name`** is lowercase with hyphens and matches the folder name.
- **`description`** says what the skill builds *and* when to use it, including the words people actually type ("tactile", "glossy", "brutalist", "glass"…). This is the only thing an agent sees before it decides to load the skill, so be specific and a little generous.
- Keep the body under ~500 lines. Teach the reasoning behind the style (why things look the way they do) so an agent can design components the skill never mentions. Put exhaustive detail in `references/`.
- Include: what the style is and isn't, the exact values, a workflow, how to extend it to new components, common mistakes, and a checklist.

## Quality bar

- **Original content only.** Demos and examples use invented names, labels and logos. Never ship another product's logo, branding, copy or screenshots, even as a placeholder.
- **One source of truth.** Values live in CSS custom properties in one file; the Tailwind presets and docs point at them rather than repeating hex codes.
- **Light and dark mode** come from the tokens alone (`.dark` or `[data-theme="dark"]`), with no per-component overrides.
- **Accessible by default:** text contrast of at least 4.5:1, 44px touch targets, visible `:focus-visible` rings, correct ARIA on custom controls, and motion that respects `prefers-reduced-motion`.
- **Works at 390px wide**, with nothing scrolling sideways.
- **Tested:** open `demo.html` in light and dark mode and at phone width. If the skill ships Tailwind presets, compile them with real Tailwind v3 and v4.

## Before opening a pull request

```bash
npx skills add . --list    # your skill should be listed with its description
```

Add a row for it to the table in the root `README.md`.
