const art = import.meta.glob<string>("../images/portfolio/*.webp", { eager: true, import: "default" });
const crops = import.meta.glob<string>("../images/work/*.webp", { eager: true, import: "default" });

export type ProjectType = "Website" | "Mobile app" | "Dashboard";

export type Project = {
  slug: string;
  name: string;
  kind: string;
  type: ProjectType;
  summary: string;
  /** Glow behind the screens, in the project's own color. */
  accent: string;
  /** Dark designs get a stronger glow, so their edges stay clear. */
  isDark: boolean;
  /** The screens, cut out in two layers so the front one can lift on hover. */
  back: string;
  front: string;
  /** Close-up used inside the slanted bars on service pages. */
  crop?: string;
  /** Behance page the project opens. */
  link: string;
};

/** Used until a project has its own case study URL in `links`. */
const PROFILE = "https://www.behance.net/sobansaeed";

/** Behance case study of each project: slug → https://www.behance.net/gallery/… */
const links: Record<string, string> = {
  "spinesync": "https://www.behance.net/gallery/258319807/Chiromier-Chiropractic-Holistic-Healing-Website",
  "1invest": "https://www.behance.net/gallery/258304781/1lnvest-Stocks-Trading-Mobile-App-UIUX-Design",
  "shoplify": "https://www.behance.net/gallery/258320443/Shoplify-E-Commerce-Mobile-App-UIUX-Design",
  "eco-heera": "https://www.behance.net/gallery/258368399/EcoHeera-Lab-Grown-Diamonds-Jewelry-Website-Design",
  "xly": "https://www.behance.net/gallery/258201965/XLY-Mobile-App-Design",
  "realtora": "https://www.behance.net/gallery/258369097/EstateCraft-Real-Estate-Website-UIUX-Design",
  "brokerage-space": "https://www.behance.net/gallery/258320681/Brokerage-Space-Real-Estate-Automation-Platform",
  "kubefinance": "https://www.behance.net/gallery/258366081/Kube-Merchants-FinTech-Mobile-App-UIUX-Design",
  "anew": "https://www.behance.net/gallery/258360419/Anew-Legal-Legal-Tech-Platform-UIUX-Design",
  "kugula": "https://www.behance.net/gallery/258367339/Kugula-E-Commerce-Marketplace-Mobile-App-Design",
};

type Row = [slug: string, name: string, type: ProjectType, kind: string, accent: string, summary: string, extra?: { isDark?: boolean; crop?: string }];

const rows: Row[] = [
  ["spinesync", "Chiromier", "Website", "Chiropractic & holistic healing website", "#4d6b5f", "A calm clinic website with treatment pages, a podcast and an appointment button always in reach.", { crop: "chiropractic-a" }],
  ["1invest", "1Invest", "Mobile app", "Stocks & trading mobile app", "#3878fb", "Stocks and crypto in one bright app, with a portfolio view, live-style charts and simple buy and sell flows.", { crop: "invest-a" }],
  ["shoplify", "Shoplify", "Mobile app", "E-commerce mobile app", "#d0a63c", "The full shopping journey, from discovering a look to reviewing the cart and checking out.", { crop: "shoplify-a" }],
  ["eco-heera", "EcoHeera", "Website", "Lab-grown diamonds & jewelry website", "#00957d", "An online store for a sustainable diamond brand, with categories, a ring builder and an editorial story.", { crop: "ecohera-a" }],
  ["xly", "XLY", "Mobile app", "Crypto betting mobile app", "#35c06f", "Sign-in, a Bitcoin wallet and full bet history for a crypto sports betting platform.", { isDark: true }],
  ["realtora", "EstateCraft", "Website", "Real estate website", "#5ba7a4", "Filterable listings, detailed property pages and easy ways to reach an agent."],
  ["brokerage-space", "Brokerage Space", "Website", "Real estate automation platform", "#2b8a8a", "A landing page for an all-in-one platform covering transactions, CRM and CMS for real estate brokers."],
  ["kubefinance", "Kube", "Mobile app", "Merchants & fintech mobile app", "#8b46f5", "Balances, payment links, transactions and loyalty points for small businesses."],
  ["anew", "Anew Legal", "Dashboard", "Legal tech platform", "#1c7a4a", "Finances, court filings and support groups brought together in one calm workspace.", { crop: "anew-a" }],
  ["kugula", "Kugula", "Mobile app", "E-commerce & marketplace mobile app", "#e11d3a", "Cars, homes, electronics and jobs in one marketplace, with uploads and order updates."],
  ["brokerspc-john", "BrokerSpc John", "Website", "Luxury realtor website", "#c8f04e", "A dark, editorial site for a realtor with a curated collection of homes.", { isDark: true }],
  ["space-visualizer", "Space Visualizer", "Website", "Interior design SaaS website", "#3b82f6", "A landing page for a tool that lets people restyle a room before buying anything."],
  ["fooders", "Fooders", "Mobile app", "Home food app", "#ffa62b", "Finds home cooks, caterers and food events nearby, with ordering built in."],
  ["v2gconnect", "V2Gconnect", "Dashboard", "EV energy dashboard", "#2fae4a", "Shows EV owners their energy use, carbon footprint and what they earn by selling power back to the grid.", { crop: "v2gconnect-a" }],
  ["ethan-realty", "Ethan Realty", "Website", "Realtor website", "#6f9a4e", "A light, photo-led site for a realtor, with listings by type and client stories."],
  ["ranch-addict", "Ranch Addict", "Mobile app", "Restaurant review app", "#f2432f", "Find restaurants on a map, browse the menu and leave a rating."],
  ["smoengi", "Smoengi", "Website", "Skincare store", "#7d9f63", "A fresh online store for natural beauty and skincare products."],
  ["brokerspc", "BrokerSpc", "Website", "Property website", "#ffb938", "A dark property site that puts large photography and featured estates first.", { isDark: true }],
  ["lemonade", "Lemonade", "Mobile app", "Drink ordering app", "#ffa62b", "Pick a flavor, customize it, pay and follow the delivery."],
  ["property-hub", "Property Hub", "Website", "Real estate website", "#6aa9e6", "Rent or buy search right in the header, with clear property details below."],
  ["skincare-routine", "Skincare Routine", "Mobile app", "Skincare app", "#8fc262", "Builds morning and evening routines, tracks each step and suggests products."],
  ["ideal-home", "Ideal Home", "Website", "Real estate website", "#a5dc6a", "Search by location, type and price, with neighborhoods shown on a map."],
  ["a3get", "a3get", "Website", "Development agency website", "#1f9a3a", "A clean site for a development agency, built around trust and a quick way to chat."],
  ["strategic-property", "Strategic Property", "Website", "Property investment website", "#b8941f", "Presents a property investment company through its track record and collection."],
];

export const projects: Project[] = rows.map(([slug, name, type, kind, accent, summary, extra]) => ({
  slug, name, type, kind, accent, summary,
  isDark: !!extra?.isDark,
  back: art[`../images/portfolio/${slug}-back.webp`],
  front: art[`../images/portfolio/${slug}-front.webp`],
  crop: extra?.crop && crops[`../images/work/${extra.crop}.webp`],
  link: links[slug] ?? PROFILE,
}));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)!;
