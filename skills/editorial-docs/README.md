# Editorial Docs

A design skill for documentation, tutorials and other sites where people spend time reading. It teaches an agent how to set a comfortable line length, separate sections with space, mark the current chapter with a fine rule and keep examples visually distinct from the explanation.

Use your own fonts, colours, content and navigation. The skill includes plain CSS, Tailwind v3 and v4 presets, and guidance for Markdown and MDX renderers.

## Preview

Open [assets/demo.html](assets/demo.html) locally in a browser. Use **Print style** to swap the font pairing and palette. **Dark mode** works with either treatment. The examples work offline.

- [Why leaves change colour](assets/examples/showcase.html) shows a two-page spread with an annotated plate. Point at a note to find it on the leaf.
- [Filtering field notes](assets/examples/lesson.html) shows a technical lesson with section navigation, code, output and hints.
- [Keeping a specimen journal](assets/examples/guide.html) shows a single-column prose guide with a different visual identity.

## Install

From the [peacedesigns collection](../../README.md), run this command once the skill is published.

```bash
npx skills add thisMeSandeep/peacedesigns --skill editorial-docs
```

For a local checkout, run `npx skills add . --skill editorial-docs` from the repository root or copy this folder to your agent's skills directory.

## Try it

> Use editorial-docs to restyle our MDX handbook. Keep our current sidebar, brand fonts and colours. Make the article, chapter index and worked examples feel like parts of one book.

## Use the CSS directly

```html
<link rel="stylesheet" href="editorial-docs.css">
<main class="ed-root">
  <article class="ed-prose ed-measure">
    <p class="ed-meta">Field methods</p>
    <h1>Pressing a leaf</h1>
    <p class="ed-lead">Pick a dry leaf that lies flat on the page.</p>
    <h2>Protect the paper</h2>
    <p>Place a sheet of scrap paper on each side of the leaf.</p>
  </article>
</main>
```

Set `data-theme="dark"` on the document element for dark mode. Override the `--ed-*` custom properties to match the site. Only [editorial-docs.css](assets/editorial-docs.css) is needed for the base styles.

Read [SKILL.md](SKILL.md) for the design rules, [components](references/components.md) for markup and interaction details, [patterns](references/patterns.md) for adapting the style and [Tailwind](references/tailwind.md) for setup.
