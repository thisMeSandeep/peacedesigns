---
name: design-discovery
description: Help someone find a visual direction for a website or app by showing rendered alternatives, learning from picks, dislikes and screenshots, and refining the favourite. Use for “I know it when I see it”, “show me options”, “I can't explain what I want”, mixing designs, or exploring variations within a style such as quiet-ui. Can create or reuse a project design preference profile with permission. Skip routine implementation with an already settled design.
license: MIT
metadata:
  collection: peacedesigns
  version: "1.0.0"
---

# Design discovery

Give someone who lacks design vocabulary a small visual decision they can make by pointing. End with a direction they recognise, expressed precisely enough to build again. The user's job is to react. The agent's job is to draw, interpret and keep track.

## Establish what stays fixed

- Read the brief, the relevant screen, project instructions, existing design system and any project design preferences. Keep the current request ahead of older preferences. Use the actual goal, copy, data shape and platform. Ask one plain question only if missing context would change what you draw, for example “What should someone be able to do here?” A one-line product idea is enough to begin with believable sample content.
- If the user names a style or skill, use its **available** instructions and assets to constrain every candidate. Keep its distinctive rules. Vary the decisions it leaves open. If the requested skill is unavailable, say so and distinguish an approximation from the named skill. Respect project rules about missing skills. Prefer previews that run with the project's existing tools.
- With no fixed style, compare genuinely different directions for the same task. In an existing product, include the current screen as an anchor when useful. For a new one, choose plausible alternatives based on the product and audience. Do not assume every project needs the collection's styles.
- For supplied references, identify visible relationships such as “large title next to a small product shot” and “lists separated by space”. Honour explicit likes and dislikes about each part. Test uncertain interpretations visually. The presence of a screenshot alone says little about which details the user likes. Keep private material local.

See [worked decisions](references/decisions.md) for Quiet UI, other skills, open briefs, references and ambiguous feedback.

## Show the first comparison

1. Pick the smallest representative slice with enough information to judge the design. For a dashboard, use the same real rows, statuses and primary action. For a homepage, try the headline, product and first decision. Make each option equally finished.
2. Render two to four alternatives at the **same viewport, content, state and zoom**. When the search is broad, give each a distinct organising idea. When one thing is uncertain, change only that thing. Check the silhouettes at a glance. A colour swap is useful for a colour decision.
3. Use the available preview surface, local HTML or rendered images. Keep experiments separate from production. Verify the actual renders at the intended size, including phone width. Show the visuals or provide one obvious way to open them. A list of design names alone leaves the user guessing.
4. Label the pictures A, B, C… with a short description of what each shows. Ask for one reaction, e.g. “Which feels closest? A letter is enough. You can also say ‘C with A’s spacing’ or ‘none’.” Allow a click, ordinary language or another reference. **Wait for the person's choice** before treating any option as preferred. If they delegate the choice, recommend one against their stated goal and make clear it is your judgement.

[The offline comparison](assets/demo.html) is a reusable example. For a new comparison, follow [the rendering guide](references/components.md) to substitute the actual product. The demo's projects, settings and number of steps are examples. If a browser cannot send choices back to the agent, provide a simple chat reply path. Never assume the agent saw a click.

## Narrow the search

Keep a small in-session record of what is fixed, what the user chose, what they rejected and what remains uncertain. Keep source letters stable. Record a pick as a favourite composition. A pick alone gives no evidence that each individual trait should become a rule.

- **“C with more room like A.”** Preserve C's structure. Borrow A's spacing. Show the combination beside the original at matching size. Name the single change and let the user choose either, undo it or finish.
- **“Something feels off.”** Keep the favourite visible. Try a pair that isolates the most consequential uncertainty. For example, keep type and content while changing boxed groups to open rows. Ask which is closer. Avoid making the user diagnose it.
- **“None.”** Discard the direction, carry forward only explicit constraints and try a different organising idea. Offer a short way to point out anything worth keeping. A reference is welcome, never required. After repeated misses, ask about one concrete contrast or the desired feeling before another round.
- **“I like this.”** Offer a direct path to using it. Skip further comparisons when the choice is clear. When feedback conflicts with a fixed style, show the closest compatible interpretation and identify any requested departure before changing the constraint.

Each round should resolve a real uncertainty. Usually a broad set and one focused comparison suffice. Keep the favourite accessible. Avoid making new rounds to fill out a questionnaire.

## Finish and remember

Show the selected result at a useful size. Describe what will carry forward in plain language. If the request includes building, apply the settled direction to the requested surface, reuse existing components and verify against the chosen render. For exploration only, leave production alone. Keep the design decision separate from permission to implement or store it.

By default keep preferences in the conversation. If the user wants them remembered, show the proposed scope and contents and obtain permission covering the write. Honour explicit permission already given. Use [project memory](references/profile.md) for the format, update rules and later reuse. Saving is optional. Never infer global taste from one screen.

Before finishing, check that the same task was compared fairly, the user's own choices survived refinement, actionable details make sense without letter labels, and any saved information has the intended scope. Report what was previewed, implemented or saved accurately.
