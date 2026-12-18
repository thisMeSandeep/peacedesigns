# Tailwind setup and class recipes

Read this when the project uses Tailwind. Use the plain CSS route (`assets/soft-ui.css`) for everything else.

## Contents
1. Pick the setup (v4, v3, no build)
2. Class recipes per component
3. shadcn/ui and `cva` button variants
4. Gotchas

---

## 1. Pick the setup

Look at the project first: `package.json` → `tailwindcss` version; a `tailwind.config.*` file means v3 (or a v4 project still on the legacy config); `@import "tailwindcss"` in CSS means v4.

### Tailwind v4

1. Copy `assets/soft-ui.css` and `assets/tailwind-v4.css` next to the main stylesheet (e.g. `app/globals.css` or `src/index.css`).
2. In the main stylesheet:
   ```css
   @import "tailwindcss";
   @import "./tailwind-v4.css";
   ```
3. If the project already declares `@custom-variant dark`, delete that line from `tailwind-v4.css`, and make sure its dark selector matches one the tokens listen to (`.dark`, `.ss-dark` or `[data-theme="dark"]`). If it doesn't, add the project's selector to the dark-token and composite-token blocks in `soft-ui.css`.

### Tailwind v3

1. Copy `assets/soft-ui.css` and `assets/tailwind-v3-plugin.js` into the project.
2. Global CSS, first line: `@import "./soft-ui.css";` (needs `postcss-import`; Next.js and Vite + PostCSS setups usually have it). Otherwise link the file before the Tailwind output.
3. `tailwind.config.js`: `darkMode: ["class"]`, `plugins: [require("./tailwind-v3-plugin.js")]`.

The utility names and colors are identical in v3 and v4, so the recipes below work for both. The only spelling differences: v4 `size-11` = v3 `h-11 w-11`, v4 `bg-linear-to-b` = v3 `bg-gradient-to-b`.

### No build (Play CDN, CodePen, quick prototypes)

The CDN can't load the preset files. Paste the contents of `soft-ui.css` into a `<style>` tag and use the `.ss-*` component classes directly. Add Tailwind utilities only for layout (flex, gap, grid, spacing). Don't try to rebuild the shadows as arbitrary values: one typo in `shadow-[inset_0_1px_0_…]` silently drops the whole shadow.

---

## 2. Class recipes

Each recipe is the complete class string. You can also use the `.ss-*` class from `soft-ui.css` (for example `class="ss-btn ss-btn--primary"`) and add utilities for layout. Both give identical results. Prefer the `.ss-*` class for checkboxes, radios, range sliders and `<select>`: they need pseudo-elements and vendor selectors that are clumsy as utilities.

Shared focus ring (append to every interactive recipe):
`focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ss-focus`
Written below as `{focus}`.

Shared motion: `transition-[transform,translate,box-shadow,filter,background-color,color] duration-150 ease-out motion-reduce:transition-none`
Written below as `{motion}`.

| Component | Classes |
|---|---|
| Primary button | `inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-[18px] text-[15px] font-semibold soft-primary hover:soft-primary-hover active:soft-primary-pressed {motion} {focus}` |
| Secondary (raised) button | `inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-[18px] text-[15px] font-medium text-ss-ink soft-raised hover:soft-raised-hover active:soft-pressed {motion} {focus}` |
| Utility pill ("More", "Filter", "Sort") | Secondary button, but `text-ss-muted` |
| Quiet button | `inline-flex h-11 items-center justify-center gap-2 rounded-full px-[18px] text-[15px] font-medium text-ss-muted hover:bg-ss-flat hover:text-ss-ink active:soft-inset {motion} {focus}` |
| Disabled (any button) | add `disabled:bg-none disabled:bg-ss-flat disabled:border-transparent disabled:shadow-none disabled:text-ss-muted disabled:opacity-70 disabled:cursor-not-allowed` |
| Icon button | `grid size-11 place-items-center rounded-full text-ss-ink soft-raised hover:soft-raised-hover active:soft-pressed {motion} {focus}`, icon `size-5` |
| Sizes | sm: `h-9 px-3.5 text-sm` · md: `h-11 px-[18px] text-[15px]` · lg: `h-[52px] px-6 text-base` |
| Nav pill | `inline-flex h-11 items-center gap-2 rounded-full px-[18px] text-[15px] font-medium text-ss-muted soft-edge hover:text-ss-ink aria-[current=page]:font-semibold aria-[current=page]:text-ss-ink active:translate-y-px active:soft-inset {motion} {focus}` |
| Status pill (static) | `inline-flex h-11 items-center gap-2 rounded-full px-[18px] text-[15px] font-medium text-ss-muted soft-raised` + dot `size-2 rounded-full bg-ss-success` |
| Tag / chip | `inline-flex h-9 items-center gap-1.5 rounded-full border border-transparent bg-ss-flat px-4 text-[15px] text-ss-ink` |
| Toggle chip | tag + `aria-pressed:soft-raised aria-pressed:font-semibold {focus}` on a `<button aria-pressed>` |
| Card | `rounded-[22px] p-[18px] soft-card` |
| Segmented well | `flex gap-0.5 rounded-full bg-ss-flat p-1 shadow-[inset_0_1px_2px_var(--ss-shadow)]` |
| Segment | `h-[38px] flex-1 rounded-full px-4 text-sm font-medium text-ss-muted hover:text-ss-ink aria-selected:text-ss-ink aria-selected:soft-thumb {motion} {focus}` (`role="tab" aria-selected`) |
| Switch | `relative h-[30px] w-[52px] shrink-0 rounded-full border border-ss-line bg-ss-flat shadow-[inset_0_1px_3px_var(--ss-shadow-strong)] aria-checked:border-transparent aria-checked:bg-ss-on after:absolute after:left-0.5 after:top-0.5 after:size-6 after:rounded-full after:soft-knob after:transition-transform aria-checked:after:translate-x-[22px] {focus}` on `<button role="switch" aria-checked>` |
| Text field | `h-11 w-full rounded-full px-4 text-base text-ss-ink placeholder:text-ss-muted soft-inset outline-none focus:soft-inset-focus {motion}` |
| Field with icon | wrapper `relative`; icon `pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-ss-muted`; input adds `pl-11` |
| Textarea | text field, but `h-auto min-h-[104px] rounded-[18px] py-3 leading-relaxed` |
| Menu | `min-w-[220px] rounded-[20px] p-2 soft-overlay` |
| Menu item | `flex min-h-11 w-full items-center gap-3.5 rounded-xl px-3.5 text-left text-[15px] font-medium text-ss-ink outline-none hover:bg-ss-flat focus-visible:bg-ss-flat`, icon `size-5` |
| Menu divider | `mx-1.5 my-2 h-px border-0 bg-ss-line` |
| Floating toolbar | `inline-flex items-center gap-1 rounded-full p-2 soft-float` |
| Toolbar button | `grid size-[52px] place-items-center rounded-full text-ss-ink hover:bg-ss-flat active:bg-ss-flat active:shadow-[inset_0_1px_2px_var(--ss-shadow)] {focus}`, icon `size-[21px]` |
| FAB | `grid size-16 place-items-center rounded-full text-ss-ink soft-float active:soft-pressed {motion} {focus}`, icon `size-[26px] stroke-[1.75]` |
| Badge | `inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold soft-primary` |
| Tooltip | `rounded-[10px] px-[11px] py-[7px] text-[13px] font-medium soft-primary` |
| Progress | use `.ss-progress` (the fill needs the primary gradient without a border); or track `h-2.5 overflow-hidden rounded-full bg-ss-flat shadow-[inset_0_1px_2px_var(--ss-shadow)]` + fill `h-full rounded-full bg-[image:var(--ss-grad-primary)]` with `style="width: 64%"` |
| Toast | `inline-flex min-h-[52px] items-center gap-3 rounded-full py-1.5 pl-[18px] pr-1.5 text-[15px] font-medium text-ss-ink soft-overlay` |
| Dialog | `w-[min(440px,calc(100vw-32px))] rounded-[28px] p-6 text-ss-ink soft-overlay backdrop:bg-black/30 backdrop:backdrop-blur-sm` |
| Page | `bg-ss-bg font-ss text-ss-ink antialiased` |

---

## 3. shadcn/ui and `cva` variants

In a shadcn project, edit `components/ui/button.tsx` rather than writing new buttons. Keep shadcn's API and swap the variant classes:

```tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[15px] font-medium " +
  "transition-[transform,translate,box-shadow,filter,background-color,color] duration-150 ease-out motion-reduce:transition-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ss-focus " +
  "disabled:pointer-events-none disabled:bg-none disabled:bg-ss-flat disabled:border-transparent disabled:shadow-none disabled:text-ss-muted disabled:opacity-70 " +
  "[&_svg]:size-[18px] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "font-semibold soft-primary hover:soft-primary-hover active:soft-primary-pressed",
        secondary: "text-ss-ink soft-raised hover:soft-raised-hover active:soft-pressed",
        outline: "text-ss-muted soft-edge hover:text-ss-ink active:soft-inset",
        ghost: "text-ss-muted hover:bg-ss-flat hover:text-ss-ink active:soft-inset",
        destructive: "font-semibold text-white border border-[#b4232a] bg-linear-to-b from-[#e5484d] to-[#c4262c] shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_1px_2px_rgba(0,0,0,.25),0_4px_12px_rgba(196,38,44,.25)] active:translate-y-px active:from-[#c4262c] active:to-[#e5484d] active:shadow-[inset_0_2px_4px_rgba(0,0,0,.3)]",
        link: "text-ss-ink underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-[18px]",
        sm: "h-9 px-3.5 text-sm",
        lg: "h-[52px] px-6 text-base",
        icon: "size-11 [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);
```

Map shadcn's theme to the tokens in `globals.css` so Card, Popover, Input and the rest follow along: `--background: var(--ss-bg); --card: var(--ss-surface); --popover: var(--ss-surface); --foreground: var(--ss-ink); --muted-foreground: var(--ss-muted); --border: var(--ss-line); --input: var(--ss-line); --ring: var(--ss-focus); --radius: 1.375rem;` Then restyle Card (`soft-card`), Popover/DropdownMenu content (`soft-overlay rounded-[20px] p-2`), Input (the text field recipe), Tabs list (segmented well) and Tabs trigger (segment, using `data-[state=active]:` in place of `aria-selected:`), Switch (track + thumb `soft-knob`).

---

## 4. Gotchas

- **Use `bg-none` before a flat background on a raised element.** The depth utilities paint with `background-image`; a plain `bg-ss-flat` sits under the gradient and won't show. `disabled:` recipes include `disabled:bg-none` for this reason.
- **Don't add `dark:` variants for depth or color.** The tokens flip under `.dark`. A `dark:` override breaks the single source of truth and usually doubles the shadow.
- **Never put two classes that set the same property on the same state** (a depth utility plus `shadow-*`, `border-0` or `bg-*`). Tailwind doesn't order utilities by their position in the class string, so which one wins is unpredictable. When a depth utility is almost right, write the parts out yourself (`bg-ss-flat shadow-[inset_0_1px_2px_var(--ss-shadow)]`) as the segmented well and switch recipes do.
- **Variant order.** `hover:`, `active:` and `aria-*:` utilities are emitted after base utilities, so `active:soft-pressed` correctly overrides `soft-raised`. Don't rely on class order in the string.
- **v4 `translate` vs v3 `transform`.** v4's `translate-y-px` uses the `translate` property. The v4 preset uses `translate`, the v3 plugin uses `transform`, so each matches its own Tailwind version. Include both in custom `transition-[...]` lists.
