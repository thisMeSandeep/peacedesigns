# Rendering a comparison

Use the host's preview tools when they are a good fit. A set of screenshots in chat can be enough. For an offline interactive page, reuse the small picker in the assets folder. Copy just the files needed into a temporary preview workspace. Avoid editing the installed skill, adding the picker to production or changing project dependencies.

## Use the offline picker

1. Copy [design-discovery.css](../assets/design-discovery.css) and [discovery.js](../assets/discovery.js) beside your HTML. The [dashboard](../assets/demo.html) loads [projects.js](../assets/projects.js) and [projects.css](../assets/projects.css) as one example. The [shop](../assets/examples/seeds.html) uses the same picker with an entirely different renderer.
2. Replace the example content, renderer and controls. Build one shared data source for all choices. Use the project's actual primitives or map their tokens locally. Prefix preview classes, keep repeated SVG IDs unique and avoid styles that leak into the picker. Each preview is a CSS size container. Use container queries so layout depends on the preview width.
3. Add `<div id="discovery"></div>` and load the script before calling `discover`. Use this minimal shape as a guide. The renderer returns trusted local HTML. Escape any dynamic text and keep untrusted input out of markup, attributes, CSS and scripts. The board makes each preview inert, so do not put real actions or forms inside it.

```js
discover({
  subject: 'Reading list',
  context: 'Same saved articles. Which list is easier to scan?',
  style: 'Keep the existing type and neutral surfaces.',
  options: [
    {id:'A', name:'Open rows', description:'Space separates entries.', values:{edges:'open'}},
    {id:'B', name:'Ruled rows', description:'A fine line separates entries.', values:{edges:'ruled'}}
  ],
  traits: [{
    key:'edges', label:'Between articles', choices:{
      open:{label:'Space',rule:'Separate articles with space alone.'},
      ruled:{label:'Lines',rule:'Use a fine horizontal rule between articles.'}
    }
  }],
  render: ({edges}) => '<div class="reading-list '+edges+'">'+articleRows+'</div>'
})
```

Here `articleRows` is the prepared content and the two list classes come from the project. Each option needs a stable letter, a short name, a description for nonvisual comparison and its values. Optional `rule` records a fixed part of that composition. Every editable trait must have a choice for each initial value, and every combination must produce a coherent result. Give each trait one job. For example, if someone borrows a book cover's cream background, keep their chosen lettering. Use separate controls for colour and type when both are in play. Include the changing detail in the trait's rule. Keep it out of the fixed rule. Avoid controls for decisions that are locked. Optional `example: {href, label}` adds a local link in the footer.

## Handoff

Show the board where the user can see it. Describe the shortest path, for example “Pick one to compare changes. You can also just reply C.” The board has no network, chat integration, browser storage or background saving. Its buttons change the preview only. Copying or downloading is explicit. The person can share their letter, their edited notes or their own reaction. An available connected preview may expose the selected state. Confirm the person's intent before treating trial clicks as a decision.

When “None of these” is shared, use the feedback to generate distinct alternatives. The offline picker prepares a message for that conversation. It cannot invent a new design by itself. When the favourite is shared, use the implementation behind that render for precise values. For a changed direction, keep the earlier version available so a person can return to it.

## Visual checks

Render the alternatives together. On desktop compare at equal widths. Stack them at phone width. Test both colour schemes, keyboard and touch controls, long labels, repeated changes, reset, copying with clipboard access blocked, and the actual contents of an exported file. Preview the winner in the real layout before applying it elsewhere. Avoid measurements taken from scaled-down thumbnails.
