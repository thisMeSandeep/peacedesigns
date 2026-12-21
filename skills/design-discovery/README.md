# Design discovery

If you know what you like when you see it, start with a picture. Tell your coding agent what you are building. It shows a few versions with the same content, then uses your reactions to refine the closest one. You can point to a favourite, borrow a detail, share a screenshot or say that none feel right.

> I’m building a project tracker. Use Quiet UI, but show me a few ways my projects could look before you build it.

## Try it offline

Open the [Quiet UI dashboard](assets/demo.html). Choose **C · Grouped cards**, then **Roomy A**. Compare the original with your version. Try changing the menu, undo your changes or go straight to **Review my choice**.

For the quickest look, open the [gig poster](assets/examples/showcase.html): one event in three directions, ready to pick.

For a project without a fixed visual style, try the [seed shop](assets/examples/seeds.html). Compare three takes on the same flower. Pick one, then borrow the lettering or colours from another.

The examples run locally. Clicks stay in the page. Tell your agent “C with A’s spacing” or paste the editable notes into your chat. **None of these** prepares a request for another round. Your agent creates the new options with your content. The examples themselves only combine the designs in each file.

## Use it in your project

Install from this repository's root.

```bash
npx skills add . --skill design-discovery
```

Once published, install from the [collection](../../README.md).

```bash
npx skills add thisMeSandeep/peacedesigns --skill design-discovery
```

The skill works alone, alongside other installed skills such as `quiet-ui`, or with an existing design system. The offline dashboard includes the Quiet UI values it needs. To use the complete Quiet UI skill on your own project, install it alongside this one.

Try a brief in your own words.

> I have a coffee subscription site in mind but I can’t describe the look. Show me three versions of the first screen with the same offer.

> Here are two sites I like. Keep the big photos from the first and the simple menu from the second. Show me how that feels on my site.

> B feels almost right. The top still feels crowded.

## Keeping your choices

You can finish without saving anything. To keep the decision for future work, ask your agent to remember it for this project. It can use your existing design notes or a project file named `DESIGN-PREFERENCES.md`. Downloading a sample from the demo saves a local copy only. Future agents need to read the file to use it.

See the [skill](SKILL.md), [worked decisions](references/decisions.md), [preview guide](references/components.md) and [project memory guide](references/profile.md).
