# Tailwind setup and class recipes

Read this when the project uses Tailwind. Use the plain CSS route (`assets/soft-ui.css`) for everything else.

## Contents
1. Pick the setup (v4, v3, no build)
2. Class recipes per component
3. Recipes for page building blocks
4. shadcn/ui and `cva` button variants
5. Chart libraries
6. Gotchas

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

## 3. Recipes for page building blocks

The containers, labels and navigation that pages are made of. Use the `.ss-*` class instead of utilities for the bars, plot, meter, accordion, prose, code block, skeleton, save bar and settings rows: they need pseudo-elements, keyframes, container queries or child selectors that turn into unreadable utility strings.

| Component | Classes |
|---|---|
| Card head | `flex flex-wrap items-start justify-between gap-3` |
| Well (inset area inside a card) | `rounded-2xl p-4 soft-inset` |
| Tile (raised, inside a well) | `rounded-xl px-3.5 py-3 soft-raised` |
| Stat label / value | label `flex items-center gap-1.5 text-[12.5px] font-medium text-ss-muted`; value `mt-1 text-[17px] font-semibold tabular-nums text-ss-ink` |
| Metric value | `text-[32px] font-semibold leading-tight tracking-[-0.035em] tabular-nums text-ss-ink` |
| Status tag | `inline-flex h-[26px] items-center gap-[5px] rounded-full bg-ss-tint-success px-2.5 text-[13px] font-medium text-ss-success-ink` (swap `success` for `warning`, `danger` or `info`; neutral: `bg-ss-flat text-ss-ink`) |
| Delta | `inline-flex h-[22px] items-center rounded-full bg-ss-tint-success px-2 text-xs font-semibold tabular-nums text-ss-success-ink` (down: `bg-ss-tint-danger text-ss-danger-ink`) |
| Swatch | `inline-block size-2.5 shrink-0 rounded-[3px] bg-ss-c1` (series 2–5: `bg-ss-c2` … `bg-ss-c5`) |
| Key cap | `inline-grid h-[22px] min-w-[22px] place-items-center rounded-[7px] px-1.5 text-xs font-medium text-ss-muted soft-key` |
| Eyebrow | `inline-flex h-[30px] items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-ss-muted soft-edge` |
| Icon tile | `inline-grid size-10 place-items-center rounded-xl text-ss-ink soft-raised`, icon `size-[19px]` |
| Destructive confirm | `inline-flex h-11 items-center justify-center gap-2 rounded-full px-[18px] text-[15px] font-semibold soft-danger hover:brightness-105 active:soft-danger-pressed {motion} {focus}` |
| Destructive trigger | secondary button with `text-ss-danger-ink` |
| Help text | `mt-1.5 text-[13px] text-ss-muted`; error `text-ss-danger-ink` |
| Sidebar item | `flex h-10 w-full items-center gap-3 rounded-xl border border-transparent px-3 text-[14.5px] font-medium text-ss-muted hover:bg-ss-flat hover:text-ss-ink aria-[current=page]:font-semibold aria-[current=page]:text-ss-ink aria-[current=page]:soft-edge aria-[current=page]:hover:bg-ss-surface {focus}`, icon `size-[18px]` |
| Sidebar group label | `px-3 pb-1.5 pt-[18px] text-xs font-semibold text-ss-muted` |
| Breadcrumbs | `<ol>` `flex flex-wrap items-center gap-1.5 text-sm text-ss-muted`; separators `text-ss-faint`; current `font-medium text-ss-ink` |
| List row | `flex min-h-14 items-center gap-3 py-2.5 [&+&]:border-t [&+&]:border-ss-line`; title `text-[15px] font-medium text-ss-ink`; meta `mt-0.5 text-[13px] text-ss-muted` |
| Table header cell | `h-9 bg-ss-flat px-3 text-left text-[12.5px] font-medium text-ss-muted first:rounded-l-[10px] last:rounded-r-[10px]` |
| Table cell | `h-[54px] border-b border-ss-line px-3 text-sm text-ss-ink-2` (drop the border on the last row) |
| Callout | `flex gap-2.5 rounded-2xl bg-ss-tint-info px-4 py-3 text-sm text-ss-ink-2`, icon `size-[18px] text-ss-info-ink` |
| Display headline | `text-balance text-[clamp(40px,6.2vw,72px)] font-bold leading-[1.02] tracking-[-0.045em] text-ss-ink` |
| Section heading | `text-balance text-[clamp(30px,4.2vw,48px)] font-bold leading-[1.08] tracking-[-0.035em] text-ss-ink` |
| Lead | `text-pretty text-[clamp(16px,1.5vw,19px)] leading-relaxed text-ss-muted` |
| Feature card | card `flex flex-col rounded-[22px] p-2 soft-card`; visual `grid min-h-[210px] place-items-center rounded-[14px] p-5 soft-inset`; body `px-3 pb-2.5 pt-4` |
| Price card top | `flex flex-col gap-3.5 rounded-[14px] p-[18px] soft-inset` inside a `rounded-[22px] p-2 pb-[22px] soft-card` |
| Showcase | shell `rounded-[30px] p-2.5 soft-float`; screen `overflow-hidden rounded-[21px] border border-ss-line bg-ss-bg shadow-[inset_0_1px_3px_var(--ss-shadow)]` |
| Band | `rounded-[32px] px-6 py-16 text-center soft-primary sm:px-14 sm:py-20` |

---

## 4. shadcn/ui and `cva` variants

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

## 5. Chart libraries

Charts follow the same rules as the `.ss-plot` pattern. With Recharts (other libraries take the same values):

```tsx
<ResponsiveContainer width="100%" height={220}>
  <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
    <CartesianGrid vertical={false} stroke="var(--ss-line)" />
    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "var(--ss-muted)", fontSize: 12 }} />
    <YAxis axisLine={false} tickLine={false} width={40} tick={{ fill: "var(--ss-muted)", fontSize: 12 }} />
    <Tooltip cursor={{ stroke: "var(--ss-muted)", strokeDasharray: "4 4" }}
             wrapperClassName="rounded-[14px] soft-overlay px-3 py-2.5 text-[13px]" />
    <Area dataKey="online" stroke="var(--ss-c1)" strokeWidth={2.25} fill="var(--ss-c1)" fillOpacity={0.07}
          activeDot={{ r: 7, fill: "var(--ss-c1)", stroke: "var(--ss-surface)", strokeWidth: 4 }} />
    <Line dataKey="markets" stroke="var(--ss-c3)" strokeWidth={2.25} strokeDasharray="5 5" dot={false} />
  </AreaChart>
</ResponsiveContainer>
```

Put the chart inside a well (`rounded-2xl p-4 soft-inset`) inside a card. For raised bars, give `<Bar>` a custom `shape` that renders a rounded rect filled with `url(#raised)` (a `<linearGradient>` from `var(--ss-raise-top)` to `var(--ss-raise-bottom)`) with a 1px `var(--ss-line)` stroke, and the highlighted bar with the primary gradient. Series colours go in order `--ss-c1` … `--ss-c5`; prefer ink and grey first.

---

## 6. Gotchas

- **Use `bg-none` before a flat background on a raised element.** The depth utilities paint with `background-image`; a plain `bg-ss-flat` sits under the gradient and won't show. `disabled:` recipes include `disabled:bg-none` for this reason.
- **Don't add `dark:` variants for depth or color.** The tokens flip under `.dark`. A `dark:` override breaks the single source of truth and usually doubles the shadow.
- **Never put two classes that set the same property on the same state** (a depth utility plus `shadow-*`, `border-0` or `bg-*`). Tailwind doesn't order utilities by their position in the class string, so which one wins is unpredictable. When a depth utility is almost right, write the parts out yourself (`bg-ss-flat shadow-[inset_0_1px_2px_var(--ss-shadow)]`) as the segmented well and switch recipes do.
- **Variant order.** `hover:`, `active:` and `aria-*:` utilities are emitted after base utilities, so `active:soft-pressed` correctly overrides `soft-raised`. Don't rely on class order in the string.
- **v4 `translate` vs v3 `transform`.** v4's `translate-y-px` uses the `translate` property. The v4 preset uses `translate`, the v3 plugin uses `transform`, so each matches its own Tailwind version. Include both in custom `transition-[...]` lists.
- **v3 has fewer ARIA variants.** v3 ships `aria-checked`, `aria-disabled`, `aria-expanded`, `aria-hidden`, `aria-pressed`, `aria-readonly`, `aria-required` and `aria-selected`; anything else (`aria-[current=page]`, `aria-[invalid=true]`) needs the bracket form. The bracket form works in v4 too, so the recipes use it.
