// Renders the three gallery frames for every skill from its live demos.
// Run after a skill's examples change:  npm run screenshots
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const demos = path.join(root, "public/demos");
const out = path.join(root, "public/shots");

// [skill, page, selector to click first (optional)] — keep in step with `shots` in src/catalog.ts
const frames = [
  ["design-discovery", "examples/seeds.html"],
  ["design-discovery", "demo.html"],
  ["design-discovery", "demo.html", "[data-pick]"],
  ["quiet-ui", "examples/dashboard.html"],
  ["quiet-ui", "examples/landing.html"],
  ["quiet-ui", "demo.html"],
  ["soft-skeuomorphic-ui", "examples/dashboard.html"],
  ["soft-skeuomorphic-ui", "examples/landing.html"],
  ["soft-skeuomorphic-ui", "demo.html"],
  ["editorial-docs", "examples/guide.html"],
  ["editorial-docs", "examples/lesson.html"],
  ["editorial-docs", "demo.html"],
  ["product-visuals", "examples/layers.html"],
  ["product-visuals", "examples/empty.html"],
  ["product-visuals", "demo.html"],
  ["micro-interactions", "examples/studio.html"],
  ["micro-interactions", "examples/settings.html"],
  ["micro-interactions", "demo.html"],
];

await mkdir(out, { recursive: true });
// Use the bundled browser, or any Chromium given in CHROMIUM_PATH
// (handy when Playwright's cached browser is a revision behind).
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const count = {};
for (const [skill, file, click] of frames) {
  count[skill] = (count[skill] || 0) + 1;
  await page.goto(pathToFileURL(path.join(demos, skill, file)).href, {
    waitUntil: "networkidle",
  });
  if (click) await page.click(click);
  await page.waitForTimeout(400);
  const dest = path.join(out, `${skill}-${count[skill]}.jpg`);
  await page.screenshot({ path: dest, type: "jpeg", quality: 82 });
  console.log("✓", path.relative(root, dest));
}
await browser.close();
