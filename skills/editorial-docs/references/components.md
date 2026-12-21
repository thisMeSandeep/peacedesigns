# Component guide

Use [editorial-docs.css](../assets/editorial-docs.css) as the source for sizes and colours. These fragments assume an `.ed-root` ancestor. Open [demo.html](../assets/demo.html) for working controls and two different type pairings. Its page layout and scripts are optional.

## Article and Markdown

```html
<article class="ed-prose ed-measure">
  <p class="ed-meta"><span>Guide 03</span><span>Field methods</span></p>
  <h1>Matching a leaf to a tree</h1>
  <p class="ed-lead">Start with the leaves still on the branch.</p>
  <p>Compare the <strong>shape</strong> before checking the <a href="#edge">edge</a>.</p>
  <h2 id="edge"><a href="#edge">Trace the outline</a></h2>
  <p>Record one word in <code>margin</code>. Press <kbd>Tab</kbd> to continue.</p>
</article>
```

- Render Markdown as direct children of `.ed-prose`. Spacing uses sibling selectors. If the renderer inserts a wrapper, put the class on the wrapper itself. For nested sections, put the section gap on the wrapper and let the first heading start flush inside it. Keep one source of heading sizes and block margins.
- Preserve native headings, ordered lists and list markers. Use `dl`, `dt`, `dd` for terms with definitions. Use `strong` for short phrases that matter to scanning. A date, reading time or version belongs in metadata only when the site has that information.
- Give each linked heading a stable unique ID. The link inherits heading ink, with an underline on hover and an outline on keyboard focus. If the project uses a hash icon, reserve space for it or place it in the margin so showing it never shifts the heading. Set `--ed-offset` to the sticky stack height plus breathing room.
- Inline code preserves repeated spaces and breaks long paths. Limit the small background to the literal. Avoid adding generated backticks or padding to code inside a block.

## Takeaway, quotation and note

```html
<aside class="ed-pull" aria-labelledby="materials">
  <p class="ed-meta" id="materials">Materials</p>
  <ul><li>A soft pencil</li><li>Two sheets of paper</li></ul>
</aside>
<blockquote><p>The underside felt like velvet.</p></blockquote>
<aside class="ed-note ed-warning" aria-labelledby="handling">
  <p class="ed-cue" id="handling">Fragile sample</p>
  <p>Keep the leaf flat while tracing it.</p>
</aside>
```

Choose one according to meaning. A takeaway belongs to the lesson and stays on the same paper. Reserve `blockquote` for quoted material. An aside contains a detour that can be skipped. Drop `ed-warning` for an ordinary note. Only the cue changes ink. Name the caution in words and keep the body readable. Use an optional small outline icon before the cue. Static notes need no live region.

## Data and drawings

```html
<div class="ed-scroll" tabindex="0" role="region" aria-label="Leaf comparison">
  <table>
    <caption>Two observations from the trail.</caption>
    <thead><tr><th scope="col">Leaf</th><th scope="col">Margin</th></tr></thead>
    <tbody><tr><th scope="row">A</th><td>Smooth</td></tr></tbody>
  </table>
</div>
<figure class="ed-figure">
  <img src="tip.svg" alt="The two edges meet at a sharp point." width="420" height="160">
  <figcaption>Follow the outline all the way to the tip.</figcaption>
</figure>
```

Use a fine grid for cell comparisons and a single rule for independent records. Align quantities to the end and set tabular figures. For dense data, give the table a content-appropriate minimum width inside the scroll region. Keep the parent grid track shrinkable with `minmax(0, 1fr)`. A short table that fits can omit the wrapper.

For inline SVG, use a `viewBox`, thin rounded strokes, and `currentColor` or the page tokens. Draw only the relationship being explained. Pair colour distinctions with shapes or direct labels. Use a meaningful accessible name and a caption that interprets the picture. Split a complex diagram before labels shrink below reading size.

## Sample, result and exercise

A simple fence can remain `pre > code`. Add a frame when source and output belong together.

```html
<figure class="ed-example">
  <figcaption><span>Read the first entry</span></figcaption>
  <pre tabindex="0" aria-label="JavaScript"><code>console.log(["oak", "ash"][0]);</code></pre>
  <div class="ed-output"><span>Output</span><pre>oak</pre></div>
</figure>
<details>
  <summary>Which index returns the second entry?</summary>
  <p>Use <code>1</code>. The first entry has index zero.</p>
</details>
```

- Leave whitespace in the source intact. Keep horizontal overflow on the source and wrap plain output. Give scrollable code a visible inset focus ring. Let the caption and tools wrap above it.
- Map syntax colours to `--ed-keyword`, `--ed-literal`, `--ed-comment` and `--ed-code`. When a highlighter supplies inline styles, configure its theme or own the frame in the renderer to avoid two backgrounds or duplicate padding.
- Put working actions after the caption text. Copy only the source. Announce success after clipboard confirmation and let readers select the code if access fails. See [specimens.js](../assets/specimens.js) for a small example.
- When a runner already exists, keep editing and feedback inside the same frame. Show pending, completed and failed states in words, preserve input on failure and announce a short status. Reserve a stable space for tools so a label change cannot move the code. A static tutorial needs no runner.
- Use native `details` and `summary` for hints or answers. A closed row has a lower rule and a disclosure marker. Opening adds the answer below at body size. Keep keyboard and pointer access equivalent.

## Orientation

```html
<nav class="ed-trail" aria-label="Breadcrumb">
  <a href="/notes">Notes</a><span aria-hidden="true">›</span>
  <span aria-current="page">Edges</span>
</nav>
<nav class="ed-nav" aria-label="In this guide">
  <p class="ed-meta">In this guide</p>
  <a href="#edge" aria-current="location">Trace the outline</a>
  <a href="#tip">Compare tips</a>
</nav>
```

A row owns its section of the continuous rule. Mark one current destination per set. Use `page` for routes and `location` for tracked sections. Keep this state in sync with the router or scroll position. Use plain links if the site does no tracking. For a nested tree, indent child links, keep parents on the page background and use a native disclosure or a button with `aria-expanded` for each group. On a phone, a labelled disclosure near the text can replace a long rail.

```html
<nav class="ed-index" aria-label="Field methods">
  <a href="/notes/edges">
    <span class="ed-number">2.1</span>
    <span>Compare edges</span>
    <small>Record the shape of the margin.</small>
  </a>
</nav>
<nav class="ed-pager" aria-label="Chapter navigation">
  <a rel="prev" href="/notes/veins"><span class="ed-meta">Previous</span><span>Veins</span></a>
  <a rel="next" href="/notes/tips"><span class="ed-meta">Next</span><span>Tips</span></a>
</nav>
```

Keep the number, linked title and description in one hit area. Omit the number for a single-column entry. The pager pairs a small direction with the real destination title. At a boundary omit the missing destination.

## Site controls

Use `.ed-bar` for a ruled header, `.ed-name` for a small wordmark, `.ed-tools` to wrap controls, `.ed-action` for quiet actions, and `.ed-button` for an outlined link or button. Add `.ed-primary` to a button for a deliberate next step. Give icon-only buttons an accessible name and mark decorative `.ed-icon` SVGs hidden from assistive technology. Use `aria-pressed` for toggles, native `disabled` for unavailable buttons and real links for destinations.

If search is requested, keep the trigger small with an optional key hint. In results use a heading-face title, muted excerpt and a slightly stronger matching phrase. Hover and keyboard selection share a subtle fill. Preserve the project's search behaviour, accessible dialog name, Escape handling and focus return.
