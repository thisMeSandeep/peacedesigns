// One data set for every candidate. Preview content is inert.
const projects = [
  ["Orbit website", "Mira", 75, "blue", '<circle r="8"/><ellipse rx="13" ry="4" transform="rotate(-35)"/>'],
  [
    "Studio identity",
    "Leon",
    50,
    "purple",
    '<path d="M0 -11L10 -5V5L0 11L-10 5V-5ZM-10 -5L0 1L10 -5M0 1V11"/>',
  ],
  ["Spring issue", "Kira", 90, "teal", '<path d="M-10 10Q-10 -11 10 -10Q11 10 -10 10ZM-10 10L3 -3"/>'],
  ["Mobile launch", "Noah", 30, "pink", '<path d="M0 -11L9 6L0 2L-9 6ZM-5 10L0 7L5 10"/>'],
];
function preview({ layout, space, nav }) {
  const menu = '<div class="p-menu"><span>Overview</span><span>Projects</span><span>Team</span></div>';
  const brand =
    '<div class="p-brand"><svg width="17" height="17" viewBox="0 0 20 20" fill="currentColor"><path d="M0 10L10 0H20L10 10ZM0 20L10 10H20L10 20Z"/></svg>Forma</div>';
  const items = projects
    .map(
      ([title, owner, percent, color, mark]) => `
  <div class="p-item" style="--data:var(--dd-${color})">
   <div class="p-name"><svg width="19" height="19" viewBox="-14 -14 28 28" stroke="var(--data)" stroke-width="2.6" fill="none" stroke-linejoin="round" stroke-linecap="round">${mark}</svg>${title}</div>
   <span class="p-owner">${owner}</span>
   <div class="p-metric">
    ${
      layout === "rings"
        ? `<svg viewBox="0 0 40 40" fill="none" stroke-width="4"><circle cx="20" cy="20" r="17" stroke="var(--dd-fill)"/><circle cx="20" cy="20" r="17" stroke="var(--data)" pathLength="100" stroke-dasharray="${percent} 100" stroke-linecap="round" transform="rotate(-90 20 20)"/></svg>`
        : `<span class="p-track"><span style="width:${percent}%"></span></span>`
    }
    <span>${percent}%</span>
   </div>
  </div>`,
    )
    .join("");
  return `<div class="p-app p-${layout} p-${nav} p-${space}">
   <div class="p-nav">${brand}${menu}</div>
   <div class="p-content"><div class="p-title">Projects<span>＋ New project</span></div>
    ${layout === "table" ? '<div class="p-head"><span>Name</span><span>Lead</span><span>Progress</span></div>' : ""}
    <div class="p-items">${items}</div>
   </div>
 </div>`;
}
discover({
  subject: "Project overview",
  context: "Same four projects, four Quiet UI layouts. Pick one to start.",
  style: "Use Quiet UI with neutral surfaces and colour in the project symbols and progress indicators.",
  example: { href: "examples/seeds.html", label: "Try a shop without a fixed style" },
  options: [
    {
      id: "A",
      rule: "Display projects in rows with a name, lead and horizontal progress bar.",
      name: "Spacious rows",
      description: "A top menu and four wide rows with progress bars.",
      values: { layout: "rows", space: "roomy", nav: "top" },
    },
    {
      id: "B",
      rule: "Use a table with labelled columns for project, lead and progress.",
      name: "Compact table",
      description: "A dedicated menu and a tight table with labelled columns.",
      values: { layout: "table", space: "compact", nav: "side" },
    },
    {
      id: "C",
      rule: "Group each project in its own card. Arrange the cards in a two-column grid where space allows.",
      name: "Grouped cards",
      description: "A dedicated menu and four cards in a two by two grid.",
      values: { layout: "cards", space: "regular", nav: "side" },
    },
    {
      id: "D",
      rule: "Show projects in open columns with circular progress above each name and lead.",
      name: "Open overview",
      description: "A top menu and four open columns with progress circles.",
      values: { layout: "rings", space: "regular", nav: "top" },
    },
  ],
  traits: [
    {
      key: "space",
      label: "Space between projects",
      choices: {
        roomy: {
          label: "Roomy",
          rule: "Give each project generous space and allow extra height for the content.",
        },
        compact: {
          label: "Close",
          rule: "Keep projects close together, with compact gaps and comfortable touch targets.",
        },
        regular: {
          label: "Balanced",
          rule: "Keep a moderate gap between projects and group related values closely.",
        },
      },
    },
    {
      key: "nav",
      label: "Menu layout",
      choices: {
        top: { label: "Top bar", rule: "Put the menu beside the brand above the projects." },
        side: {
          label: "Separate",
          rule: "Use a narrow left menu on wide screens. Give the menu its own row above the projects on narrow screens.",
        },
      },
    },
  ],
  render: preview,
});
