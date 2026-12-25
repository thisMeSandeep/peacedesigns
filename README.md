# peacedesigns

Free, open design skills for AI coding agents. Start with **Design discovery** when you want to see options before choosing a direction. The style skills teach agents how to build components and pages in a consistent visual language. Use **Product visuals** to explain features through original illustrations, **Background designer** to choose what sits behind your content and **Micro-interactions** to guide feedback and motion. All three work with the collection’s styles or your own design system.

Works with Claude Code, Cursor, Codex, OpenCode, GitHub Copilot, Windsurf and [many more agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) through the open [Agent Skills](https://agentskills.io) format. MIT licensed, free forever.

## Skills

| Skill | What it builds | Stack |
|---|---|---|
| [**soft-skeuomorphic-ui**](skills/soft-skeuomorphic-ui) | Tactile, lit-from-above components: raised pill buttons, glossy primaries, nav pills, chips, cards, menus, floating toolbars, switches and inset fields, plus wells, stat tiles, charts, tables and sidebars. Also how to compose them into landing pages, dashboards, settings and docs pages | CSS, Tailwind v3/v4, shadcn/ui |
| [**quiet-ui**](skills/quiet-ui) | Minimal, clean, sleek components with a quiet frame and colourful content: tone-stepped surfaces, frame cards, tinted badges, stat tiles, chart cards, tables that sort and search, menus, forms. Usability rules come first. Also how to compose them into landing pages, dashboards, settings and docs pages | CSS, Tailwind v3/v4, shadcn/ui |
| [**editorial-docs**](skills/editorial-docs) | Book-like documentation, tutorials and text-heavy sites with readable prose, fine rules, chapter navigation, diagrams and worked examples. Adapts to your fonts, colours and page structure. | CSS, Tailwind v3/v4, Markdown/MDX |
| [**micro-interactions**](skills/micro-interactions) | Chooses where to add feedback, transitions and replayable feature previews during ordinary UI work, even when you don't ask for animation. | Any stack or theme |
| [**product-visuals**](skills/product-visuals) | Original illustrations that show how a product works, from miniature review scenes and layered maps to static empty states. Includes an interactive comparison of icons and illustrations. | SVG, HTML, CSS, optional JavaScript |
| [**design-discovery**](skills/design-discovery) | Compare rendered options for the same screen, mix favourite details and optionally keep a project design profile. Explore freely or within a chosen style such as Quiet UI. | Any design system, offline HTML previews |
| [**background-designer**](skills/background-designer) | Backgrounds for heroes, sections, cards and slides: washes, soft folds, patterns, illustrated scenes, photos and framed product stages. Picks the one that suits the page, says when plain is better, and measures text contrast on the result. | CSS, SVG, canvas, any stack |

Open a skill’s `assets/demo.html` in a browser to try its components and interactions offline. Each skill also includes example pages in `assets/examples/`.

## Install

You need Node.js 18 or newer. Nothing else.

```bash
# Pick skills interactively
npx skills add thisMeSandeep/peacedesigns

# Install one skill
npx skills add thisMeSandeep/peacedesigns --skill soft-skeuomorphic-ui

# See what's in the collection without installing
npx skills add thisMeSandeep/peacedesigns --list
```

Useful options:

| Option | Effect |
|---|---|
| `-g` | Install for your user, in every project, instead of just this one |
| `-a claude-code` | Install for one agent (`cursor`, `codex`, `opencode`, …); `-a '*'` for all |
| `-y` | Skip prompts |
| `--all` | Every skill, every agent, no prompts |

Keep them current with `npx skills update`. Remove one with `npx skills remove soft-skeuomorphic-ui`.

### Without the CLI

Copy a folder from `skills/` into your agent's skills directory: `~/.claude/skills/` for Claude Code, or `.agents/skills/` in a project for most other agents. In Claude's apps, upload the `.skill` file from this repo's [Releases](../../releases).

## Using a skill

Just ask for what you want. The agent loads the skill when the request matches:

> I can’t describe the dashboard I want. Show me a few versions using Quiet UI so I can pick one.

> Build a pricing card with a monthly/yearly toggle in the soft, tactile pill-button style.

> Restyle our shadcn Button, Tabs and Switch so they look pressable and lit from above.

> Build an analytics dashboard with a sidebar, KPI cards, a chart and a table. Keep it minimal and clean, with colour only in the data.

> Give our documentation the feel of a printed handbook. Keep the existing navigation, typeface and brand colours.

> Illustrate how a hiking app combines terrain, trails and a chosen route. Let visitors assemble the map.

> Our landing page hero feels flat. Choose a background that suits the product and keep the headline readable.

> Build an upload queue with retries and a way to reorder files.

For the upload queue, `micro-interactions` can guide the agent to show progress on the relevant file and keep it easy to follow as it moves. Agents with automatic skill discovery can select it from the task. If yours needs an explicit instruction, add “Use micro-interactions when building or changing interactive UI” to its project instructions.

## Contributing

New styles are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the structure every skill in the collection follows.

## License

[MIT](LICENSE). Use the skills and the code they produce in anything, personal or commercial, with no attribution required in the products you build.
