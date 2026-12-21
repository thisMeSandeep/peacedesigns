# Applying the style to a site

A design succeeds when a reader recognises the same family in an index, a lesson halfway down the page and a search result. Keep the user's navigation model and content order. Choose treatments by the reader's task.

## When the reader is choosing

A documentation home, course outline or archive often contains repeated destinations. Group them by the content's own taxonomy. Give a group its heading, a short description if available and a run of links. Use a shared rule to signal a new group. A number or date can hang off the start edge. A line of explanation belongs under the title, aligned with its words.

In a wide existing grid, use a fine top rule on each group, let the headings share a baseline, and leave the links open. In a narrow list, use the same title and supporting text with a single separator. Remove redundant framing and equal-height blank space. A home title can be a step above the article scale, around 40–56px, with the same regular stroke. If artwork belongs here, use a simple subject drawing with open space around it.

## When the reader is learning

In [the worked lesson](../assets/examples/lesson.html), the lead introduces the task, the thin vertical rule groups the outcomes, and an example interrupts the prose just long enough to show input and result. The reader returns to the explanation at the original left edge. Preserve that relationship whether the example is a formula, an audio clip or a code editor.

Use heading gaps to separate steps. A shared hint belongs beside the step that needs it. Let optional explanations open inline. For a quiz, keep the question on paper, use native labelled choices with generous targets, and put feedback directly under the answer. Show the result in text. Place a completion action only where there is actual progress to save.

## When the reader is looking something up

For API references, use a steady run of anchored headings. Let an identifier take the place of a title when it is the name readers search for. Use mono for the signature, a definition list for a few arguments and a table when readers need to compare the same attributes across many arguments. Make a required flag legible in words. Keep short defaults inline.

For a glossary, give the term stronger ink and keep its definition close. Group an alphabet index with the same thin guide used in navigation. A single paragraph definition usually needs no border. For release notes, dates take the place of section metadata. Keep the product's normal headings and preserve the chronology.

## When the reader is absorbed in prose

[The journal guide](../assets/examples/guide.html) uses a different type pairing, palette and page structure. The title remains regular, section openings get more space than paragraph breaks, and the quotation borrows the takeaway's single edge. Let a sustained passage stay uninterrupted. Footnotes can sit behind one end rule with smaller type, hanging numbers and links back to their references.

## Adapting an existing brand

1. Identify which face gives the best paragraph texture, which gives clear title shapes and which keeps literals distinct. If all roles share a family, separate them through size, leading, tracking and ink. Keep controls aligned to the body. Check fallback fonts while the preferred face loads.
2. Apply the site's colour roles to the tokens. Keep surfaces close together, headings sharper than body copy, and metadata legible on both paper and inset fill. Pick an accessible shade for text links even when the brand's usual accent is light. Recheck the foreground of solid actions.
3. Measure a typical wrapped paragraph, a long title, a numeric index and a mixed line of code and prose. Tune `--ed-width`, `--ed-size`, `--ed-weight` and `--ed-leading` before editing each template. For a different script, check native punctuation, character density and the height of combining marks.
4. Inspect the navigation once with a long translated label. Narrow the supporting UI or collapse it before reducing text size. The reading surface and every grid ancestor that holds it must be allowed to shrink.

Example overrides after the stylesheet, using existing project variables:

```css
.reader.ed-root {
  --ed-title: var(--brand-heading);
  --ed-body: var(--brand-reading);
  --ed-mono: var(--brand-code);
  --ed-weight: 450;
  --ed-accent: var(--link-text);
  --ed-on-accent: var(--link-contrast);
  --ed-offset: calc(var(--masthead-height, 0px) + 1.5rem);
}
```

Use a weight the font actually supports. When mapping an entire theme, set paper, aside, fill, line, ink, text, muted, accent, on-accent and warning together. Map the source, bar, result, seam and syntax roles separately if the project has a code theme.

## Diagnose a mismatch

| What you see | Adjustment |
|---|---|
| Every section looks equally important | Remove repeated enclosures. Compare the gap above each heading with the gap below it. |
| A page feels like a sales page | Reduce title weight and size, let the lead use body ink, and return navigation to text links. |
| The reader loses their place in dense text | Add real heading landmarks and differentiate the current destination with weight and a line segment. |
| An index feels like a dashboard | Replace individual tiles and badges with a shared rule, aligned numbers and title/description pairs. |
| A code block overwhelms the explanation | Remove repeated toolbars and labels. Keep short literals inline and reserve a joined frame for a worked example. |
| The page only resembles the style with the original fonts | Compare a greyscale view at reading size. Restore the proportions and the contrast between expansive prose and compact supporting text. |
