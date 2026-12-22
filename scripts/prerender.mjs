// Runs after `vite build`: writes the rendered HTML into dist/index.html and dist/404.html.
import { readFile, rm, writeFile } from "node:fs/promises";
import { projects, render } from "../dist-ssr/entry-server.js";

const MARKER = "<!--app-html-->";
const template = await readFile("dist/index.html", "utf8");
if (!template.includes(MARKER)) throw new Error(`${MARKER} not found in dist/index.html`);

const fill = (html, content) => html.replace(MARKER, () => content);

const home = await render("/");
if (!home.includes("<h1")) throw new Error("Prerendered home page has no <h1>");
const canonical = template.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
if (!canonical) throw new Error("Missing canonical URL");
const images = projects.map(({ image }) => {
  const url = new URL(image, canonical);
  if (url.protocol !== "https:" || !home.includes(`src="${image}"`)) {
    throw new Error(`Expected a crawlable portfolio image: ${image}`);
  }
  return `    <image:image><image:loc>${url.href.replaceAll("&", "&amp;")}</image:loc></image:image>`;
});
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${canonical}</loc>
${images.join("\n")}
  </url>
</urlset>
`);
await writeFile("dist/index.html", fill(template, home));

const notFoundHead =
  '<title>Page not found | BySoban</title>\n    <meta name="robots" content="noindex" />';
const notFound = template.replace(/<!--seo-start-->[\s\S]*<!--seo-end-->/, () => notFoundHead);
await writeFile("dist/404.html", fill(notFound, await render("/404")));

await rm("dist-ssr", { recursive: true, force: true });
console.log("Prerendered index.html and 404.html");
