import { renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router";
export { SITE, headHtml, pageImages, pages } from "./content/seo";
import { routes } from "./app/routes";

// Renders a route to HTML at build time so crawlers get the full page content.
export async function render(path: string) {
  const { query, dataRoutes } = createStaticHandler(routes);
  const context = await query(new Request(`https://www.bysoban.com${path}`));
  if (context instanceof Response) {
    throw new Error(`Unexpected redirect while prerendering ${path}`);
  }
  return renderToString(
    <StaticRouterProvider
      router={createStaticRouter(dataRoutes, context)}
      context={context}
      hydrate={false}
    />,
  );
}
