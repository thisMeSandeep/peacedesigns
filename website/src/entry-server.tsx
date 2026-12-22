// Used only by scripts/prerender-routes.mjs, at build time.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "./App";

export { headTags, pages, robots, sitemap } from "./seo";

const basename = import.meta.env.BASE_URL;

export const render = (path: string) =>
  renderToString(
    <StaticRouter basename={basename} location={basename.replace(/\/$/, "") + path}>
      <App />
    </StaticRouter>,
  );
