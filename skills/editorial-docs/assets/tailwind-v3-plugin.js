/* Load editorial-docs.css after Preflight. This plugin exposes the same tokens to utilities. */
const plugin = require("tailwindcss/plugin");
const token = name => `var(--ed-${name})`;
const colours = [
  "paper", "aside", "fill", "line", "ink", "text", "muted", "accent", "on-accent",
  "warn", "source", "bar", "result", "seam", "code", "comment", "literal", "keyword",
];

module.exports = plugin(() => {}, {
  theme: {
    extend: {
      colors: { ed: Object.fromEntries(colours.map(key => [key, token(key)])) },
      fontFamily: { "ed-body": [token("body")], "ed-title": [token("title")], "ed-mono": [token("mono")] },
      borderRadius: { ed: token("radius"), "ed-inline": token("inline") },
      maxWidth: { "ed-reading": token("width"), "ed-lead": token("lead-width") },
      spacing: { "ed-gap": token("gap"), "ed-block": token("block"), "ed-section": token("section") },
    },
  },
});
