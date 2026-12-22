import { agents, asset, repo, skillPath, skills, type Skill } from "./catalog";

/** Where the site is published. Canonical links, share images and the sitemap need full addresses. */
const origin = "https://peacedesigns.sandeepnayal.com";
const absolute = (path: string) => origin + asset(path.replace(/^\//, ""));

const siteName = "Peace Designs";
const author = "DevSandeepSingh";

export const homeTitle = "Peace Designs: design skills for Claude Code, Cursor & Codex";
export const notFoundTitle = "Not found · Peace Designs";
export const skillTitle = (skill: Skill) => `${skill.name} skill for Claude Code & Cursor · Peace Designs`;

export type Page = {
  /** Route to render. */
  path: string;
  /** File in dist/ to write. */
  file: string;
  title: string;
  description: string;
  /** Missing on pages that should stay out of search. */
  url?: string;
  image?: { url: string; alt: string };
  jsonLd?: object;
};

const person = { "@type": "Person", name: author, url: `https://x.com/${author}` };

const homeDescription =
  "Seven free, open-source design skills for developers and vibecoders. Install one and Claude Code, Cursor or Codex builds interfaces in that style.";

const home: Page = {
  path: "/",
  file: "index.html",
  title: homeTitle,
  description: homeDescription,
  url: absolute("/"),
  image: { url: absolute("og/home.jpg"), alt: "Peace Designs: design skills for developers and vibecoders" },
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: siteName, url: absolute("/"), description: homeDescription, author: person },
      {
        "@type": "ItemList",
        name: "Design skills",
        itemListElement: skills.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          url: absolute(skillPath(s)),
        })),
      },
    ],
  },
};

const skillPage = (skill: Skill): Page => {
  const url = absolute(skillPath(skill));
  const image = absolute(`og/${skill.id}.jpg`);
  return {
    path: skillPath(skill),
    file: `skills/${skill.id}/index.html`,
    title: skillTitle(skill),
    description: `${skill.description} A free design skill for Claude Code, Cursor and Codex.`,
    url,
    image: { url: image, alt: `${skill.name}: ${skill.description}` },
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareSourceCode",
          name: skill.name,
          description: skill.description,
          url,
          image,
          codeRepository: `${repo}/tree/main/skills/${skill.id}`,
          license: "https://opensource.org/license/mit",
          runtimePlatform: agents.map((a) => a.name),
          isAccessibleForFree: true,
          author: person,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: siteName, item: absolute("/") },
            { "@type": "ListItem", position: 2, name: skill.name, item: url },
          ],
        },
      ],
    },
  };
};

const notFound: Page = {
  path: "/404",
  file: "404.html",
  title: notFoundTitle,
  description: "This page isn’t here.",
};

export const pages: Page[] = [home, ...skills.map(skillPage), notFound];

const escape = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

/** Everything a page needs in <head> besides its assets. */
export function headTags(page: Page) {
  const name = (key: string, value: string) => `<meta name="${key}" content="${escape(value)}" />`;
  const property = (key: string, value: string) => `<meta property="${key}" content="${escape(value)}" />`;
  const tags = [`<title>${escape(page.title)}</title>`, name("description", page.description)];
  if (!page.url || !page.image) return [...tags, name("robots", "noindex")].join("\n    ");
  return [
    ...tags,
    name("robots", "index, follow, max-image-preview:large"),
    `<link rel="canonical" href="${page.url}" />`,
    property("og:type", "website"),
    property("og:site_name", siteName),
    property("og:title", page.title),
    property("og:description", page.description),
    property("og:url", page.url),
    property("og:image", page.image.url),
    property("og:image:type", "image/jpeg"),
    property("og:image:width", "1200"),
    property("og:image:height", "630"),
    property("og:image:alt", page.image.alt),
    name("twitter:card", "summary_large_image"),
    name("twitter:creator", `@${author}`),
    // "<" is escaped so no text can close the script early.
    `<script type="application/ld+json">${JSON.stringify(page.jsonLd).replaceAll("<", "\\u003c")}</script>`,
  ].join("\n    ");
}

export const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.flatMap((p) => (p.url ? [`  <url><loc>${p.url}</loc></url>`] : [])).join("\n")}
</urlset>
`;

export const robots = () => `User-agent: *
Allow: /

Sitemap: ${absolute("sitemap.xml")}
`;
