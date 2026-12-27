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
  /** Behance case study the project opens. */
  link: string;
};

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
  "brokerspc-john": "https://www.behance.net/gallery/258369241/John-Estate-Advisory-Real-Estate-Agent-Dark-Website",
  "space-visualizer": "https://www.behance.net/gallery/258210415/Space-Visualizer-AI-Interior-Design-Landing-Page",
  "fooders": "https://www.behance.net/gallery/258366887/PLAPLA-Food-Delivery-Culinary-Mobile-App-Design",
  "v2gconnect": "https://www.behance.net/gallery/258209911/EcoCharge-EV-Charging-Energy-Platform-UIUX-Design",
  "ethan-realty": "https://www.behance.net/gallery/258320533/John-Estate-Advisory-Real-Estate-Agent-Website",
  "ranch-addict": "https://www.behance.net/gallery/258368739/DineRate-Restaurant-Review-Mobile-App-Design",
  "smoengi": "https://www.behance.net/gallery/258201491/SMOENGI-Cosmetics-Beauty-E-Commerce-Website-Design",
  "brokerspc": "https://www.behance.net/gallery/258209601/Doe-Realty-Group-Real-Estate-Agent-Website-Design",
  "lemonade": "https://www.behance.net/gallery/258368005/Lemona-Lemonade-Beverage-Selling-Mobile-App-Design",
  "property-hub": "https://www.behance.net/gallery/258367461/Global-Property-Hub-Real-Estate-Website-Design",
  "skincare-routine": "https://www.behance.net/gallery/258368905/Glowy-Smart-Skincare-Routine-Tracking-Mobile-App",
  "ideal-home": "https://www.behance.net/gallery/258210971/Lumina-Living-Real-Estate-Website-UIUX-Design",
  "a3get": "https://www.behance.net/gallery/258366271/Top-3-Developers-Tech-Enterprise-Website-Design",
  "strategic-property": "https://www.behance.net/gallery/258367021/PrimeNest-Realty-Property-Consultancy-Website-Design",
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
  ["brokerspc-john", "John Estate Advisory", "Website", "Real estate agent dark website", "#c8f04e", "A dark, editorial site for a realtor with a curated collection of homes.", { isDark: true }],
  ["space-visualizer", "Space Visualizer", "Website", "AI interior design landing page", "#3b82f6", "A landing page for a tool that lets people restyle a room before buying anything."],
  ["fooders", "PLAPLA", "Mobile app", "Food delivery & culinary mobile app", "#ffa62b", "Finds home cooks, caterers and food events nearby, with ordering built in."],
  ["v2gconnect", "EcoCharge", "Dashboard", "EV charging energy platform", "#2fae4a", "Shows EV owners their energy use, carbon footprint and what they earn by selling power back to the grid.", { crop: "v2gconnect-a" }],
  ["ethan-realty", "John Estate Advisory", "Website", "Real estate agent website", "#6f9a4e", "A light, photo-led site for a realtor, with listings by type and client stories."],
  ["ranch-addict", "DineRate", "Mobile app", "Restaurant review mobile app", "#f2432f", "Find restaurants on a map, browse the menu and leave a rating."],
  ["smoengi", "SMOENGI", "Website", "Cosmetics & beauty e-commerce website", "#7d9f63", "A fresh online store for natural beauty and skincare products."],
  ["brokerspc", "Doe Realty Group", "Website", "Real estate agent website", "#ffb938", "A dark property site that puts large photography and featured estates first.", { isDark: true }],
  ["lemonade", "Lemona", "Mobile app", "Lemonade & beverage selling mobile app", "#ffa62b", "Pick a flavor, customize it, pay and follow the delivery."],
  ["property-hub", "Global Property Hub", "Website", "Real estate website", "#6aa9e6", "Rent or buy search right in the header, with clear property details below."],
  ["skincare-routine", "Glowy", "Mobile app", "Smart skincare & routine tracking mobile app", "#8fc262", "Builds morning and evening routines, tracks each step and suggests products."],
  ["ideal-home", "Lumina Living", "Website", "Real estate website", "#a5dc6a", "Search by location, type and price, with neighborhoods shown on a map."],
  ["a3get", "Top 3% Developers", "Website", "Tech & enterprise website", "#1f9a3a", "A clean site for a development agency, built around trust and a quick way to chat."],
  ["strategic-property", "PrimeNest Realty", "Website", "Property consultancy website", "#b8941f", "Presents a property investment company through its track record and collection."],
];

export const projects: Project[] = rows.map(([slug, name, type, kind, accent, summary, extra]) => ({
  slug, name, type, kind, accent, summary,
  isDark: !!extra?.isDark,
  back: art[`../images/portfolio/${slug}-back.webp`],
  front: art[`../images/portfolio/${slug}-front.webp`],
  crop: extra?.crop && crops[`../images/work/${extra.crop}.webp`],
  link: links[slug],
}));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)!;
