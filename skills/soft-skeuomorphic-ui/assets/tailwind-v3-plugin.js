/* ==========================================================================
   Soft skeuomorphic UI — Tailwind CSS v3 plugin
   1. Load the tokens and component classes once, first in your global CSS:
        @import "./soft-ui.css";          (needs postcss-import, which Next.js has)
        @tailwind base; @tailwind components; @tailwind utilities;
      or link soft-ui.css with a <link> before the Tailwind build.
   2. tailwind.config.js:
        module.exports = {
          darkMode: ["class"],
          content: [...],
          plugins: [require("./tailwind-v3-plugin.js")],
        };
   The utilities and colors match the v4 preset (tailwind-v4.css) by name.
   ========================================================================== */
const plugin = require("tailwindcss/plugin");

const depth = {
  ".soft-edge": {
    border: "1px solid var(--ss-line)",
    backgroundColor: "var(--ss-surface)",
    boxShadow: "var(--ss-elev-edge)",
  },
  ".soft-raised": {
    border: "1px solid var(--ss-line)",
    backgroundImage: "var(--ss-grad-raised)",
    boxShadow: "var(--ss-elev-raised)",
  },
  ".soft-raised-hover": {
    filter: "brightness(var(--ss-hover-lift))",
    boxShadow: "var(--ss-elev-hover)",
  },
  ".soft-pressed": {
    filter: "none",
    transform: "translateY(1px)",
    backgroundImage: "var(--ss-grad-pressed)",
    boxShadow: "var(--ss-elev-pressed)",
  },
  ".soft-primary": {
    border: "1px solid var(--ss-primary-edge)",
    backgroundImage: "var(--ss-grad-primary)",
    color: "var(--ss-primary-ink)",
    boxShadow: "var(--ss-elev-primary)",
  },
  ".soft-primary-hover": {
    filter: "brightness(var(--ss-primary-hover))",
  },
  ".soft-primary-pressed": {
    filter: "none",
    transform: "translateY(1px)",
    backgroundImage: "var(--ss-grad-primary-pressed)",
    boxShadow: "var(--ss-elev-primary-pressed)",
  },
  ".soft-inset": {
    border: "1px solid var(--ss-line)",
    backgroundColor: "var(--ss-flat)",
    boxShadow: "var(--ss-elev-inset)",
  },
  ".soft-inset-focus": {
    backgroundColor: "var(--ss-surface)",
    boxShadow: "var(--ss-elev-inset), var(--ss-ring)",
  },
  ".soft-thumb": {
    backgroundImage: "var(--ss-grad-raised)",
    boxShadow: "var(--ss-elev-thumb)",
  },
  ".soft-knob": {
    backgroundImage: "var(--ss-grad-thumb)",
    boxShadow: "var(--ss-elev-knob)",
  },
  ".soft-card": {
    border: "1px solid var(--ss-line)",
    backgroundColor: "var(--ss-surface)",
    boxShadow: "var(--ss-elev-card)",
  },
  ".soft-float": {
    border: "1px solid var(--ss-line)",
    backgroundImage: "var(--ss-grad-raised)",
    boxShadow: "var(--ss-elev-float)",
  },
  ".soft-overlay": {
    border: "1px solid var(--ss-line)",
    backgroundColor: "var(--ss-surface)",
    boxShadow: "var(--ss-elev-overlay)",
  },
};

module.exports = plugin(
  ({ addUtilities }) => addUtilities(depth),
  {
    theme: {
      extend: {
        colors: {
          ss: {
            bg: "var(--ss-bg)",
            surface: "var(--ss-surface)",
            ink: "var(--ss-ink)",
            muted: "var(--ss-muted)",
            line: "var(--ss-line)",
            flat: "var(--ss-flat)",
            focus: "var(--ss-focus)",
            success: "var(--ss-success)",
            on: "var(--ss-on)",
            danger: "var(--ss-danger)",
            "primary-ink": "var(--ss-primary-ink)",
          },
        },
        fontFamily: { ss: ["var(--ss-font)"] },
      },
    },
  }
);
