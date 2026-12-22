// Renders the 1200x630 share images in public/og and the home screen icon.
// Run after changing a skill's name, description, tone or first gallery frame:  npm run og
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const pub = path.join(root, "public");
const out = path.join(pub, "og");
const url = (p) => pathToFileURL(path.join(root, p)).href;
const skills = JSON.parse(await readFile(path.join(root, "src/skills.json"), "utf8"));

const css = `
  @font-face { font-family: Geist; font-weight: 100 900; src: url("${url("node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2")}"); }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; font-family: Geist; color: #18181b; -webkit-font-smoothing: antialiased; }
  .brand { display: flex; align-items: center; gap: 12px; font-size: 28px; font-weight: 600; letter-spacing: -.03em; }
  .brand img { width: 36px; }
  h1 { font-weight: 500; letter-spacing: -.045em; line-height: 1.02; text-wrap: balance; }
  .shot { position: absolute; border-radius: 18px; box-shadow: 0 0 0 1px #12121814, 0 30px 70px -20px #12121840; }
  .copy { position: absolute; inset: 64px auto 64px 64px; width: 470px; display: flex; flex-direction: column; }
  .copy h1 { font-size: 72px; margin-top: auto; }
  .copy p { font-size: 28px; line-height: 1.35; letter-spacing: -.015em; color: #3f3f46; margin-top: 22px; }
  .home { height: 100%; padding-top: 56px; display: flex; flex-direction: column; align-items: center; text-align: center; background: linear-gradient(#fff, #f2f2f4); }
  .home h1 { font-size: 76px; margin-top: 26px; width: 1000px; }
`;
const brand = `<div class="brand"><img src="${url("public/favicon.svg")}">Peace Designs</div>`;
const shot = (id, style) => `<img class="shot" src="${url(`src/shots/${id}-1-1600.webp`)}" style="${style}">`;

const cards = {
  home: `<div class="home">${brand}<h1>Design skills for developers and vibecoders</h1>
    ${shot("editorial-docs", "width:480px;left:-30px;top:392px")}
    ${shot("background-designer", "width:480px;right:-30px;top:392px")}
    ${shot("quiet-ui", "width:560px;left:320px;top:352px")}</div>`,
};
for (const s of skills) {
  cards[s.id] = `<div style="height:100%;background:linear-gradient(135deg,${s.tone[0]},${s.tone[1]})">
    <div class="copy">${brand}<h1>${s.name}</h1><p>${s.description}</p></div>
    ${shot(s.id, "width:800px;left:590px;top:65px")}</div>`;
}

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage();
// A real file, because a blank page may not load file:// images and fonts.
const temp = path.join(out, ".card.html");

async function capture(html, size, options) {
  await writeFile(temp, `<!doctype html><meta charset="utf-8"><style>${css}</style>${html}`);
  await page.setViewportSize(size);
  await page.goto(pathToFileURL(temp).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot(options);
  console.log("✓", path.relative(root, options.path));
}

try {
  for (const [name, html] of Object.entries(cards))
    await capture(html, { width: 1200, height: 630 }, { path: path.join(out, `${name}.jpg`), type: "jpeg", quality: 86 });
  await capture(
    `<img src="${url("public/favicon.svg")}" style="position:absolute;inset:0;width:180px;height:180px;padding:22px;background:#fff">`,
    { width: 180, height: 180 },
    { path: path.join(pub, "apple-touch-icon.png") },
  );
} finally {
  await rm(temp, { force: true });
  await browser.close();
}
