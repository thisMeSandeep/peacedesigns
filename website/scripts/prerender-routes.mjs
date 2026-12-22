// Turns the built app into finished pages: each route gets its own HTML file with
// its content and its own title, description, share tags and structured data, so
// deep links work and crawlers that don't run JavaScript can read everything.
// Also writes 404.html, sitemap.xml and robots.txt.
import { glob, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, "dist");
const serverDir = path.join(root, "node_modules/.prerender");

await build({
  root,
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: serverDir, emptyOutDir: true, copyPublicDir: false },
});
const { headTags, pages, render, robots, sitemap } = await import(
  pathToFileURL(path.join(serverDir, "entry-server.js")).href
);
await rm(serverDir, { recursive: true });

// Fails the build if index.html changes shape, rather than shipping empty pages.
function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html has no match for ${pattern}`);
  return html.replace(pattern, () => replacement);
}

const template = await readFile(path.join(dist, "index.html"), "utf8");
for (const page of pages) {
  let html = swap(template, /\s*<meta name="description"[^>]*>/, "");
  html = swap(html, /<title>.*?<\/title>/, headTags(page));
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${render(page.path)}</div>`);
  const file = path.join(dist, page.file);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}
await writeFile(path.join(dist, "sitemap.xml"), sitemap());
await writeFile(path.join(dist, "robots.txt"), robots());

// The demos are sample screens for made-up products. Keep them out of search results.
let demos = 0;
for await (const file of glob("demos/**/*.html", { cwd: dist })) {
  const full = path.join(dist, file);
  const html = await readFile(full, "utf8");
  await writeFile(full, swap(html, /<head>/i, '<head>\n<meta name="robots" content="noindex">'));
  demos++;
}
console.log(`prerendered ${pages.length} pages, sitemap.xml and robots.txt; ${demos} demos set to noindex`);
