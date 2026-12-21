---
name: editorial-docs
description: Design or restyle documentation sites, tutorials, lesson pages, knowledge bases, manuals and other text-heavy websites in a restrained, book-like editorial style. Use for readable long-form prose, chapter indexes, article navigation, code examples, diagrams and callouts. Preserve the user's layout, colours and fonts while applying consistent typographic hierarchy, reading rhythm and fine rules. Works with any stack, including Markdown, MDX, CSS and Tailwind.
license: MIT
metadata:
  collection: peacedesigns
  version: "1.0.0"
---

# Editorial Docs

Make the page read like a well-typeset handbook. A reader scanning down the page sees the chapter breaks first, can find their place in the margins, and can settle into several paragraphs without crossing a box. A worked example has a distinct boundary. The explanation resumes on the same baseline grid and leading edge.

## Start with the reading experience

1. Inspect the actual content renderer, existing type and theme tokens, navigation and responsive behaviour. Keep the requested information architecture, copy, interactions and brand. Work on the smallest relevant surface.
2. Style a representative passage with a wrapped heading, a lead, two paragraphs and a list. Judge it at reading size. Get the hierarchy and space right before adding supporting UI.
3. Assign each additional element a job using the rules below. Add only the elements the material needs. A glossary can use this language with no sidebar, code, illustration or controls.
4. Implement in the project's idiom. Use [assets/editorial-docs.css](assets/editorial-docs.css) directly or translate its roles and proportions into existing primitives. For HTML, put `ed-root` on the host and `ed-prose` on the rendered article. Use `ed-measure` only where a width cap is useful. For Tailwind, see [references/tailwind.md](references/tailwind.md).
5. Check a dense passage and a sparse one, then the whole page. Use [the offline specimens](assets/demo.html) for comparison. Switch the type and palette to see what should survive a rebrand.

## Keep the hierarchy when the typeface changes

The title has the strongest ink and a regular stroke. Body copy is a little softer. Utility text is smaller, more compact and still legible. Reserve semibold for a term, active destination or short cue. A restrained serif for titles, a clear sans for reading and a fixed-width face for literals are useful defaults. The roles also work with a single family.

| Role | Starting size / line height | Character |
|---|---|---|
| Article title | 32–40px / 1.25 | Regular, balanced lines, −0.015em tracking |
| Section and subsection | 28 and 21px / 1.25 | Same voice and weight as title |
| Index entry or adjacent chapter | 18–20px / 1.3 | Echo the heading face even in navigation |
| Lead | 18px / 1.7 | Body face, a little shorter in measure |
| Paragraph | 16px / 1.7 | Normal weight, natural spacing, ragged end |
| Navigation and captions | 14px / 1.45–1.5 | Secondary ink, tabular numbers |
| Metadata | 12px / 1.5 | Spaced capitals at 0.09em, plain text, middle dots between facts |
| Inline and block code | 0.85em and 14px / 1.65 | No ligatures, preserve spaces |

- Keep the **optical** steps. With an all-sans brand, try 450–500 for titles if regular loses definition. With a small x-height, enlarge the body slightly and recheck wrapping. Use natural tracking and case in scripts where spaced capitals are inappropriate.
- Start around 44rem for continuous prose and 38rem for a lead. Check real lines of text in the chosen face. Aim for about 65–85 Latin characters at comfortable desktop widths. Preserve generous leading on phones. Give extra room to tables or figures independently of prose.
- Use the same left edge for related copy, headings, rules and examples in left-to-right text. Mirror it in right-to-left text. Align numbers with the first line of their titles and hang wrapped text under the words.

## Use space to punctuate

A heading belongs to what follows. At a 16px base use **52px before a section and 16px after**, **40px before a subsection and 8px after**. Put a label 8px above its title. Give the title 16px before the lead. Collapse the gap when a heading starts the page.

Allow 16px between paragraphs, 8px between list items, 4px between tightly related facts, 24px around a figure or aside and up to 64px at a chapter boundary. Use the larger adjacent gap once. Repeated equal blocks of padding make a lesson feel like a feed.

## Decide how much of an edge to draw

| What the reader is doing | Treatment |
|---|---|
| Following the main argument | Continuous page surface. Use type, lists and whitespace. Leave ordinary sections open. |
| Scanning repeated destinations or questions | A single 1px rule between entries. Pair a title with smaller supporting text. Place numbers in a quiet, aligned gutter. |
| Finding their place | A fine continuous guide beside a group of links. Change just the current segment and strengthen its text. Keep parent groups and neighbouring rows plain. |
| Pausing for a takeaway or quotation | One 3px start rule, 16px inset, same paper. Use a small label only when helpful. |
| Reading a tangent, caution or captioned diagram | A hairline enclosure with 8px corners. A note gets a slight surface change and a short title. A figure keeps the paper and a centred caption. |
| Switching to a different kind of material | A self-contained specimen. For code, join caption, source and output in one frame with subtle tonal steps. For prose, a quotation or transcription may need only the start rule. |

The edge signals a change in reading behaviour. Avoid a card around the article, a box around every step, stacked outlines, elevated panels, gradients and large capsules. Keep small inline surfaces at 4px corners. Use an unboxed, fine outline drawing if an illustration helps explain the subject.

## Give navigation and actions a smaller voice

- Underline links in prose with a little air below the baseline. In dedicated navigation, rely on grouping, hover, focus and current state. Keep header and footer on the page surface with a fine separating rule where needed.
- Keep metadata factual. Leave out invented chapter numbers, durations, badges and progress. Show an actual measured reading position as a thin line along an existing rule if requested.
- Use compact labels and 16–20px outline icons with rounded 1.5px strokes in generous hit areas. Use a text action or a lightly outlined rectangle. Reserve solid fill for a clear next action. Previous and next destinations can be plain ruled links.
- Change ink, underline, line or surface on interaction. Avoid moving the text. Keep heading links discoverable on focus. If navigation collapses, preserve a keyboard-accessible route and the current location.

## Adapt and extend

Map the user's colours to paper, secondary surface, inline fill, rule, heading, body, subdued text, action and warning. Keep the lightness order in both themes, reversing it for dark paper. Use the accent precisely on a link, current segment, note title or focus indicator. Code can keep its own dark surface across themes. Preserve separation between source and result with any requested palette.

For an unfamiliar component, decide whether it continues the prose, helps orientation, interrupts briefly or contains a separate task. Choose the lightest edge that communicates that role. Borrow the type and spacing from its nearest neighbour. For example, a changelog entry can use a small date above a regular title, open paragraphs and a rule between releases. A pronunciation control can sit beside a term as a single outline speaker with an accessible name.

See [references/components.md](references/components.md) for markup, states and renderer integration. See [references/patterns.md](references/patterns.md) for adapting this language to different kinds of sites and checking a redesign. Compare [a technical lesson](assets/examples/lesson.html) and [a prose guide](assets/examples/guide.html). Treat the page structures as examples.

## Review before delivery

- [ ] With colours removed, type and spacing still distinguish title, explanation, metadata and current position. The user's chosen layout and fonts still work.
- [ ] A long paragraph reads comfortably. A heading sits closer to its explanation than to the previous section. Ordinary prose flows without panels.
- [ ] Navigation wraps cleanly. Examples and figures line up with the text. Long identifiers wrap inline and wide content scrolls locally.
- [ ] At 390px, at desktop width and with enlarged text, the page has no sideways scroll. Anchor targets clear sticky UI.
- [ ] Check both themes, 4.5:1 text contrast, visible keyboard focus, non-colour state cues, 44px touch targets for controls and reduced motion. Test the actual links, disclosures and actions.
