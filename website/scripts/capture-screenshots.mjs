// Renders the three gallery frames for every skill from its live demos.
// Run after a skill's examples change:  npm run screenshots
import { chromium } from "playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const demos = path.join(root, "public/demos");
const out = path.join(root, "src/shots");
const widths = [800, 1200, 1600]; // keep in step with shotWidths in src/catalog.ts

// [skill, page, width (default 1080)] in the order of `shots` in src/skills.json.
// Showcases fill the frame with their own colour. Every other page is shown as a
// window on that colour, cropped to its top so the details stay readable.
const frames = [
  ["design-discovery", "examples/showcase.html"],
  ["design-discovery", "examples/seeds.html"],
  ["design-discovery", "demo.html"],
  ["quiet-ui", "examples/showcase.html"],
  ["quiet-ui", "examples/landing.html"],
  ["quiet-ui", "examples/dashboard.html"],
  ["soft-skeuomorphic-ui", "examples/showcase.html"],
  ["soft-skeuomorphic-ui", "examples/landing.html"],
  ["soft-skeuomorphic-ui", "demo.html"],
  ["editorial-docs", "examples/showcase.html"],
  ["editorial-docs", "examples/lesson.html"],
  ["editorial-docs", "examples/guide.html"],
  ["product-visuals", "examples/showcase.html"],
  ["product-visuals", "demo.html"],
  ["product-visuals", "examples/empty.html", 640],
  ["micro-interactions", "examples/showcase.html"],
  ["micro-interactions", "examples/studio.html"],
  ["micro-interactions", "examples/settings.html"],
  ["background-designer", "examples/showcase.html"],
  ["background-designer", "examples/folds.html"],
  ["background-designer", "examples/stage.html"],
];
const skills = JSON.parse(await readFile(path.join(root, "src/skills.json"), "utf8"));
const tones = Object.fromEntries(skills.map((s) => [s.id, s.tone]));

await mkdir(out, { recursive: true });
// Use the bundled browser, or any Chromium given in CHROMIUM_PATH
// (handy when Playwright's cached browser is a revision behind).
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
});
// One tab per skill, all at once.
await Promise.all(skills.map(({ id }) => capture(id)));
await browser.close();

/** Resizes and encodes in the browser, so no image library is needed. */
async function toWebp(page, png, width) {
  const data = await page.evaluate(
    async ([png, width]) => {
      const img = new Image();
      img.src = `data:image/png;base64,${png}`;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = Math.round((width * img.naturalHeight) / img.naturalWidth);
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/webp", 0.82);
    },
    [png, width],
  );
  if (!data.startsWith("data:image/webp")) throw new Error("This browser can't encode WebP");
  return Buffer.from(data.split(",")[1], "base64");
}

async function capture(skill) {
  const encoder = await browser.newPage();
  const page = await browser.newPage({ deviceScaleFactor: 2, reducedMotion: "reduce" });
  const own = frames.filter(([id]) => id === skill);
  for (const [i, [, file, width = 1080]] of own.entries()) {
    const showcase = file.endsWith("showcase.html");
    await page.setViewportSize(showcase ? { width: 800, height: 500 } : { width, height: Math.round(width * 0.64) });
    await page.goto(pathToFileURL(path.join(demos, skill, file)).href, { waitUntil: "load" });
    await page.waitForTimeout(400);
    if (!showcase) {
      const shot = (await page.screenshot({ type: "png" })).toString("base64");
      const [light, deep] = tones[skill];
      await page.setViewportSize({ width: 800, height: 500 });
      await page.setContent(`<body style="margin:0;height:500px;overflow:hidden;background:radial-gradient(90% 90% at 30% 0,${light},${deep})">
        <img src="data:image/png;base64,${shot}" style="display:block;width:724px;margin:38px auto 0;border-radius:14px;box-shadow:0 0 0 1px #0000000f,0 24px 50px -16px #0005">`);
      await page.waitForFunction(() => document.images[0].complete);
    }
    const png = (await page.screenshot({ type: "png" })).toString("base64");
    for (const w of widths) {
      const dest = path.join(out, `${skill}-${i + 1}-${w}.webp`);
      await writeFile(dest, await toWebp(encoder, png, w));
      console.log("✓", path.relative(root, dest));
    }
  }
}
