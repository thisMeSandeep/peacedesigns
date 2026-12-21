# Tailwind integration

The presets expose the CSS variables as utilities. Use the same HTML component classes in both versions. Place `ed-root` around the reading surface. Apply `ed-prose` directly to the Markdown output container. Avoid layering another typography preset over it.

## v4

Copy [tailwind-v4.css](../assets/tailwind-v4.css) and [editorial-docs.css](../assets/editorial-docs.css) together. Import the preset from the main CSS entry.

```css
@import "tailwindcss";
@import "./tailwind-v4.css";
```

The preset imports components into the components layer and maps utility names using `@theme inline`. Utilities can override individual defaults. The canonical sheet is already included.

## v3

Copy [tailwind-v3-plugin.js](../assets/tailwind-v3-plugin.js) alongside the Tailwind config. Use a `.cjs` extension for the plugin if the package declares ESM. Add the plugin to the project's existing list.

```js
// tailwind.config.cjs
module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx,md,mdx,astro}"],
  plugins: [require("./tailwind-v3-plugin.js")],
};
```

The plugin only registers utilities. Load [editorial-docs.css](../assets/editorial-docs.css) once after the Tailwind stylesheet so Preflight runs before the reading styles. For example, use two stylesheet links or import both files from the application entry in that order. Use token overrides for changes to the component defaults. v3 colour utilities reference complete CSS colours, so use a surface role instead of an opacity suffix.

## Shared recipes

| Purpose | Utilities |
|---|---|
| Reading column | `mx-auto min-w-0 max-w-ed-reading font-ed-body text-ed-text` |
| Lead | `max-w-ed-lead text-lg leading-[1.7]` |
| Section | `mt-ed-section font-ed-title text-[1.75rem] leading-tight tracking-[-0.015em] text-ed-ink` |
| Index number | `text-sm tabular-nums text-ed-muted` |
| Aside | `my-ed-block rounded-ed border border-ed-line bg-ed-aside p-ed-gap` |
| Key | `rounded-ed-inline bg-ed-fill font-ed-mono text-ed-ink` |
| Selected link | `border-s border-ed-accent font-semibold text-ed-accent` |
| Example | `overflow-hidden rounded-ed border border-ed-seam bg-ed-source text-ed-code` |

For instance, a footnote section outside the article can extend the style with utilities alone.

```html
<aside class="mx-auto mt-ed-section max-w-ed-reading border-t border-ed-line pt-ed-gap text-sm leading-relaxed text-ed-muted">
  <h2 class="mb-2 font-ed-title text-xl font-normal text-ed-ink">Notes</h2>
  <ol class="list-decimal ps-5">
    <li id="note-1">Measurements include the stalk. <a href="#ref-1">Return to text</a></li>
  </ol>
</aside>
```

Use the site's theme switch on an ancestor (`.dark` or `data-theme="dark"`). The variables change together. For a component library, keep its accessible behaviours and map its background, foreground, muted text, border and link roles to the corresponding tokens inside the documentation area. Check for global resets that hide markers or inject quotes around code.
