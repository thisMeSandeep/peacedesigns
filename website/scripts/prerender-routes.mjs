// Static hosts serve files, not routes. Give every page its own index.html
// (with its own title and description) so deep links and refreshes work,
// and a 404.html that boots the app for anything else.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, "dist");
const skills = JSON.parse(await readFile(path.join(root, "src/skills.json"), "utf8"));
const html = await readFile(path.join(dist, "index.html"), "utf8");

const escape = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const page = (title, description) =>
  html
    .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(description)}`);

for (const s of skills) {
  const dir = path.join(dist, "skills", s.id);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), page(`${s.name} · Peace Designs`, s.description));
}
await writeFile(path.join(dist, "404.html"), page("Not found · Peace Designs", "This page isn’t here."));
console.log(`prerendered ${skills.length} skill routes + 404.html`);
