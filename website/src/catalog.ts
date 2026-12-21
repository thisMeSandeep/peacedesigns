import data from "./skills.json";

export type Shot = { label: string; caption: string };
export type Skill = (typeof data)[number];

export const skills: Skill[] = data;
export const repo = "https://github.com/thisMeSandeep/peacedesigns";
export const repoSlug = "thisMeSandeep/peacedesigns";

/** Public asset URL that respects the build's SITE_BASE. */
export const asset = (path: string) => import.meta.env.BASE_URL + path;

export const shotUrl = (skill: Skill, index: number) =>
  asset(`shots/${skill.id}-${index + 1}.jpg`);

export const demoUrl = (skill: Skill) =>
  asset(`demos/${skill.id}/examples/${skill.example}.html`);

export const skillPath = (skill: Skill) => `/skills/${skill.id}/`;

export const agents = [
  { id: "claude-code", name: "Claude Code" },
  { id: "cursor", name: "Cursor" },
  { id: "codex", name: "Codex" },
  { id: "opencode", name: "OpenCode" },
  { id: "windsurf", name: "Windsurf" },
];

export function installCommand(opts: {
  skill?: string;
  agent?: string;
  global?: boolean;
}) {
  return [
    `npx skills add ${repoSlug}`,
    opts.skill && `--skill ${opts.skill}`,
    opts.agent && `-a ${opts.agent}`,
    opts.global && "-g",
  ]
    .filter(Boolean)
    .join(" ");
}
