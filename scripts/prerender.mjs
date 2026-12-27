// Runs after `vite build`: writes one HTML file per page in src/content/seo.ts,
// plus 404.html and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { SITE, headHtml, pageImages, pages, render } from "../dist-ssr/entry-server.js";

const MARKER = "<!--app-html-->";
const HEAD = /<!--seo-start-->[\s\S]*<!--seo-end-->/;
const template = await readFile("dist/index.html", "utf8");
if (!template.includes(MARKER) || !HEAD.test(template)) throw new Error("Prerender markers missing from dist/index.html");

async function writePage(path, file) {
  const body = await render(path);
  const h1s = body.match(/<h1/g)?.length ?? 0;
  if (h1s !== 1) throw new Error(`${path} should have exactly one <h1>, found ${h1s}`);
  const html = template.replace(HEAD, () => headHtml(path)).replace(MARKER, () => body);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const paths = Object.keys(pages);
for (const path of paths) await writePage(path, path === "/" ? "dist/index.html" : `dist${path}.html`);
await writePage("/404", "dist/404.html");

const entries = paths.map((path) => {
  const images = pageImages(path).map((src) => `\n    <image:image><image:loc>${new URL(src, SITE)}</image:loc></image:image>`);
  return `  <url>\n    <loc>${SITE}${path}</loc>${images.join("")}\n  </url>`;
});
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join("\n")}
</urlset>
`,
);

await rm("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${paths.length} pages, 404.html and sitemap.xml`);
