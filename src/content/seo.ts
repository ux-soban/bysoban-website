import { projects } from "./projects";
import { services } from "./services";

export const SITE = "https://www.bysoban.com";

type Crumb = { name: string; path: string };
export type Meta = {
  title: string;
  description: string;
  image: string;
  jsonLd: object[];
};

const PERSON = { "@id": `${SITE}/#soban` };

const crumbs = (items: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: SITE + c.path,
  })),
});

const page = (path: string, title: string, description: string, trail: Crumb[], extra: object[] = []): [string, Meta] => [
  path,
  { title, description, image: "/og-image.jpg", jsonLd: [crumbs(trail), ...extra] },
];

const person = {
  "@type": "Person",
  ...PERSON,
  name: "Soban Saeed",
  url: `${SITE}/`,
  jobTitle: "UI/UX Designer",
  address: { "@type": "PostalAddress", addressCountry: "PK" },
  knowsAbout: ["UI Design", "UX Design", "SaaS Design", "Mobile App Design", "Website Design", "Web Development", "Wireframing", "Prototyping", "Usability Testing", "Design Systems", "Figma"],
  sameAs: [
    "https://www.behance.net/sobansaeed",
    "https://www.linkedin.com/in/soban-saeed-1bbb5b246",
    "https://instagram.com/ux.soban",
    "https://x.com/ux_soban",
  ],
};

/** Every indexable page. The prerender step and sitemap are generated from this. */
export const pages: Record<string, Meta> = Object.fromEntries([
  [
    "/",
    {
      title: "Soban Saeed | UI/UX Designer for SaaS, Mobile Apps & Websites",
      description:
        "Explore Soban Saeed’s UI/UX design portfolio, from trading dashboards to mobile checkouts and booking websites. Compare design packages starting at $149.",
      image: "/og-image.jpg",
      jsonLd: [
        { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "BySoban", publisher: PERSON },
        person,
        {
          "@type": "Service",
          "@id": `${SITE}/#service`,
          name: "UI/UX Design",
          serviceType: "UI/UX Design",
          areaServed: "Worldwide",
          provider: PERSON,
          offers: [["Starter", "149"], ["Growth", "349"], ["Premium", "799"]].map(([name, price]) => ({
            "@type": "Offer", name, price, priceCurrency: "USD",
          })),
        },
      ],
    },
  ] as [string, Meta],
  page("/services", "UI/UX Design Services: SaaS, Apps & Websites | BySoban",
    "UI/UX design services by Soban Saeed: SaaS and web apps, mobile apps and websites, from wireframes to a build-ready Figma file. Packages from $149.",
    [{ name: "Services", path: "/services" }]),
  ...services.map((s) =>
    page(`/services/${s.slug}`, s.metaTitle, s.metaDescription,
      [{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }],
      [{ "@type": "Service", name: s.name, serviceType: s.name, description: s.metaDescription, url: `${SITE}/services/${s.slug}`, areaServed: "Worldwide", provider: { ...person } }])),
  page("/portfolio", "UI/UX Design Portfolio: Websites & Mobile Apps | BySoban",
    "UI/UX projects by Soban Saeed: websites, mobile apps and dashboards for real estate, finance, health, food and e-commerce, all on Behance.",
    [{ name: "Portfolio", path: "/portfolio" }]),
  page("/about", "About Soban Saeed, UI/UX Designer | BySoban",
    "Soban Saeed is a UI/UX designer based in Pakistan, working with startups, agencies and founders worldwide on SaaS, mobile app and website design.",
    [{ name: "About", path: "/about" }], [person]),
  page("/contact", "Hire a UI/UX Designer: Contact Soban Saeed | BySoban",
    "Tell me about your SaaS product, app or website and get a reply within 24 hours. Contact Soban Saeed, UI/UX designer for startups and agencies.",
    [{ name: "Contact", path: "/contact" }]),
]);

export const NOT_FOUND_TITLE = "Page not found | BySoban";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** <head> tags for a page, inserted at build time. */
export function headHtml(path: string): string {
  const m = pages[path];
  if (!m) return `<title>${NOT_FOUND_TITLE}</title>\n    <meta name="robots" content="noindex" />`;
  const url = SITE + path;
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": m.jsonLd }).replace(/</g, "\\u003c");
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="BySoban" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:image" content="${SITE + m.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@ux_soban" />`,
    `<script type="application/ld+json">${ld}</script>`,
  ].join("\n    ");
}

/** Images worth listing in the sitemap for a page. */
export function pageImages(path: string): string[] {
  if (path === "/portfolio") return projects.map((p) => p.front);
  return [];
}

