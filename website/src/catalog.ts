import data from "./skills.json";

export type Shot = { label: string; caption: string };
export type Skill = (typeof data)[number];

export const skills: Skill[] = data;
export const repo = "https://github.com/thisMeSandeep/peacedesigns";
export const repoSlug = "thisMeSandeep/peacedesigns";

/** Public asset URL that respects the build's SITE_BASE. */
export const asset = (path: string) => import.meta.env.BASE_URL + path;

// Imported rather than served from public/, so each file gets a hashed name
// that browsers can cache for good.
const shotFiles = import.meta.glob<string>("./shots/*.webp", { eager: true, query: "?url", import: "default" });
const shotWidths = [800, 1200, 1600] as const;

export const shotUrl = (skill: Skill, index: number, width: (typeof shotWidths)[number] = 800) =>
  shotFiles[`./shots/${skill.id}-${index + 1}-${width}.webp`];

export const shotSrcSet = (skill: Skill, index: number) =>
  shotWidths.map((w) => `${shotUrl(skill, index, w)} ${w}w`).join(", ");

export const demoUrl = (skill: Skill) =>
  asset(`demos/${skill.id}/examples/${skill.example}.html`);

/** The same demo playing by itself, for the two skills whose subject is motion. */
export const loopUrl = (skill: Skill) => demoUrl(skill) + (skill.live ? "?loop" : "");

export const skillPath = (skill: Skill) => `/skills/${skill.id}/`;

/** Each id matches public/icons/<id>.svg. `scale` evens out marks drawn with extra margin. */
export type Agent = { id: string; name: string; color?: string; scale?: number };

export const agents: Agent[] = [
  { id: "claude-code", name: "Claude Code", color: "#D97757" },
  { id: "cursor", name: "Cursor" },
  { id: "codex", name: "Codex" },
  { id: "opencode", name: "OpenCode" },
  { id: "windsurf", name: "Windsurf", scale: 1.3 },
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
