import chiropracticImg from "../images/chiropractic.webp";
import chiropracticFull from "../images/work/chiropractic-full.webp";
import chiropracticA from "../images/work/chiropractic-a.webp";
import chiropracticB from "../images/work/chiropractic-b.webp";
import chiropracticC from "../images/work/chiropractic-c.webp";
import xlyImg from "../images/xly.webp";
import xlyFull from "../images/work/xly-full.webp";
import xlyA from "../images/work/xly-a.webp";
import xlyB from "../images/work/xly-b.webp";
import xlyC from "../images/work/xly-c.webp";
import shoplifyImg from "../images/shoplify.webp";
import shoplifyFull from "../images/work/shoplify-full.webp";
import shoplifyA from "../images/work/shoplify-a.webp";
import shoplifyB from "../images/work/shoplify-b.webp";
import shoplifyC from "../images/work/shoplify-c.webp";
import ecoheraImg from "../images/ecohera.webp";
import ecoheraFull from "../images/work/ecohera-full.webp";
import ecoheraA from "../images/work/ecohera-a.webp";
import ecoheraB from "../images/work/ecohera-b.webp";
import ecoheraC from "../images/work/ecohera-c.webp";
import investImg from "../images/invest.webp";
import investFull from "../images/work/invest-full.webp";
import investA from "../images/work/invest-a.webp";
import investB from "../images/work/invest-b.webp";
import investC from "../images/work/invest-c.webp";
import realestateImg from "../images/realestate.webp";
import realestateFull from "../images/work/realestate-full.webp";
import realestateA from "../images/work/realestate-a.webp";
import realestateB from "../images/work/realestate-b.webp";
import realestateC from "../images/work/realestate-c.webp";

export type ProjectDetail = {
  image: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  category: "Website Design" | "Mobile App Design";
  service: "website-design" | "mobile-app-design";
  year: string;
  /** Background color of the project artwork, used behind its images. */
  color: string;
  /** Short text for cards. */
  summary: string;
  /** Opening line of the case study. */
  intro: string;
  challenge: string;
  approach: string;
  scope: string[];
  image: string;
  hero: string;
  ogImage: string;
  details: ProjectDetail[];
  link: string;
  metaTitle: string;
  metaDescription: string;
};

const BEHANCE = "https://www.behance.net/sobansaeed";

export const projects: Project[] = [
  {
    slug: "spinesync",
    name: "SpineSync",
    kind: "Chiropractic website",
    category: "Website Design",
    service: "website-design",
    year: "2024",
    color: "#283a35",
    summary:
      "A calm, multi-page website for a chiropractic clinic, with treatment pages, a wellness blog and an appointment button always in reach.",
    intro:
      "A clinic website that explains each treatment in plain language and keeps booking one click away.",
    challenge:
      "People looking for a chiropractor are often in pain and unsure which treatment they need. The site had to explain chiropractic, osteopathy and prenatal care without sounding clinical, and give a new visitor enough confidence to book.",
    approach:
      "I gave every treatment its own page with the same simple rhythm: what it is, who it helps and what to expect. Warm photography and generous white space keep the tone calm, while deep green marks the moments that matter.",
    scope: ["Home page", "Treatment pages", "About the practice", "Wellness blog", "Appointment entry points"],
    image: chiropracticImg,
    hero: chiropracticFull,
    ogImage: "/og/chiropractic.jpg",
    details: [
      {
        image: chiropracticA, width: 1058, height: 1109,
        alt: "SpineSync home page with a consultation button and two therapy cards",
        title: "A home page that answers “can you help me?”",
        body: "The headline, a free consultation button and patient reviews sit together in the first screen. Therapies follow straight after, so visitors can recognize their own problem quickly.",
      },
      {
        image: chiropracticB, width: 879, height: 1263,
        alt: "SpineSync osteopathy and about pages explaining how treatment works",
        title: "Treatment pages that teach first",
        body: "Osteopathy and chiropractic pages break unfamiliar ideas into short sections paired with photos of real treatment, so nothing about the first visit is a surprise.",
      },
      {
        image: chiropracticC, width: 875, height: 1263,
        alt: "SpineSync wellness blog and pregnancy care page",
        title: "A blog and care pages for specific needs",
        body: "The insights page gives the clinic a place to answer common questions, and pregnancy care gets a dedicated page with its benefits listed clearly.",
      },
    ],
    link: BEHANCE,
    metaTitle: "Chiropractic Website Design: SpineSync Case Study | BySoban",
    metaDescription:
      "How I designed SpineSync, a chiropractic website with clear treatment pages, a wellness blog and booking always in reach. UI/UX by Soban Saeed.",
  },
  {
    slug: "xly",
    name: "XLY",
    kind: "Crypto betting app",
    category: "Mobile App Design",
    service: "mobile-app-design",
    year: "2024",
    color: "#04130c",
    summary:
      "A dark, focused mobile app for a crypto sports betting platform, covering sign-in, a Bitcoin wallet and full bet history.",
    intro:
      "A mobile betting app that keeps the balance, the next action and every past bet easy to read.",
    challenge:
      "Betting with crypto combines two things people are careful with: money and unfamiliar units. The app had to show balances in BTC clearly, make deposits and withdrawals obvious, and let players check exactly what happened to every bet.",
    approach:
      "I built the app around one wallet screen. The balance sits at the top, the main action is the only bright button, and everything else is a clear row underneath. Color is kept for status, so green, red and amber always mean something.",
    scope: ["Sign-in and sign-up", "Wallet dashboard", "Deposit and withdraw", "Bet history", "Bonus program"],
    image: xlyImg,
    hero: xlyFull,
    ogImage: "/og/xly.jpg",
    details: [
      {
        image: xlyA, width: 1058, height: 1358,
        alt: "XLY wallet screen showing total balance, deposit, withdraw and bonus program",
        title: "One screen for the whole wallet",
        body: "Total balance, placing a bet, deposits, withdrawals and the weekly bonus all live on a single screen, in order of how often they’re needed.",
      },
      {
        image: xlyC, width: 640, height: 1239,
        alt: "XLY bet history list with one bet expanded to show odds, stake and payout",
        title: "Bet history you can check at a glance",
        body: "An icon and color show whether each bet was won, lost or is still pending. Tapping a row opens the match, odds, stake and payout without leaving the list.",
      },
      {
        image: xlyB, width: 643, height: 1239,
        alt: "XLY sign-in screen with email, password and social sign-in options",
        title: "A quick way back in",
        body: "Returning players can sign in with email or with Apple, Google or Facebook, and password recovery sits right where it’s needed.",
      },
    ],
    link: BEHANCE,
    metaTitle: "Crypto Betting App Design: XLY Case Study | BySoban",
    metaDescription:
      "A look inside XLY, a crypto betting app design with a clear BTC wallet, simple deposits and easy-to-check bet history. UI/UX by Soban Saeed.",
  },
  {
    slug: "eco-heera",
    name: "Eco Heera",
    kind: "Lab-grown diamond store",
    category: "Website Design",
    service: "website-design",
    year: "2023",
    color: "#00957d",
    summary:
      "An online store for a sustainable diamond brand, with a filterable catalogue, a step-by-step ring builder and an editorial brand story.",
    intro:
      "An online jewelry store that makes choosing a diamond feel guided instead of overwhelming.",
    challenge:
      "Buying a diamond online is a big decision, and lab-grown diamonds raise extra questions. The store had to present a large catalogue, let shoppers design their own ring and explain why the brand is different.",
    approach:
      "I split the experience into two clear paths: browse finished jewelry, or build a piece step by step. Emerald green and soft neutrals keep attention on the stones, and the sustainability story has its own place instead of interrupting the shopping.",
    scope: ["Home page", "Catalogue and filters", "Ring builder", "Product pages", "Cart", "Brand story"],
    image: ecoheraImg,
    hero: ecoheraFull,
    ogImage: "/og/ecohera.jpg",
    details: [
      {
        image: ecoheraA, width: 1058, height: 1109,
        alt: "Eco Heera home page with jewelry categories and a build-your-own ring section",
        title: "Two ways to start shopping",
        body: "Visitors can shop by category or start their own design from a diamond or a setting. Diamond shapes are shown as pictures, so nobody needs to know the vocabulary first.",
      },
      {
        image: ecoheraC, width: 875, height: 1263,
        alt: "Eco Heera ring builder steps, product details and brand story page",
        title: "A ring builder that shows its steps",
        body: "Choosing a diamond, picking a setting and completing the ring are numbered at the top of the page, so shoppers always know where they are.",
      },
      {
        image: ecoheraB, width: 879, height: 1263,
        alt: "Eco Heera cart and catalogue pages with filters and prices",
        title: "A catalogue and cart built for comparison",
        body: "Filters sit above a clean product grid. In the cart, each custom piece is grouped with its stone and setting so the total is easy to follow.",
      },
    ],
    link: BEHANCE,
    metaTitle: "Jewelry E-commerce Website Design: Eco Heera | BySoban",
    metaDescription:
      "Eco Heera is a lab-grown diamond store design with a filterable catalogue, step-by-step ring builder and clear cart. UI/UX by Soban Saeed.",
  },
  {
    slug: "1invest",
    name: "1Invest",
    kind: "Stock trading app",
    category: "Mobile App Design",
    service: "mobile-app-design",
    year: "2024",
    color: "#3878fb",
    summary:
      "A bright, readable trading app for stocks and crypto, with a portfolio dashboard, live-style charts and simple buy and sell flows.",
    intro:
      "A trading app that puts a lot of market data on a small screen and still feels easy to read.",
    challenge:
      "Trading apps can bury newer investors in numbers. This one had to show balances, indexes, watchlists and company data on a phone while keeping it obvious what to look at and what to do next.",
    approach:
      "I ordered the information by question: how am I doing, what am I watching, what do I own? Small trend charts replace columns of figures, and buy and sell stay in the same place on every stock.",
    scope: ["Portfolio dashboard", "Stock detail and charts", "Wishlist and holdings", "Discover and news", "Buy and sell flow"],
    image: investImg,
    hero: investFull,
    ogImage: "/og/invest.jpg",
    details: [
      {
        image: investA, width: 1058, height: 1358,
        alt: "1Invest dashboard showing balance, market indexes, wishlist and stocks",
        title: "A dashboard that reads top to bottom",
        body: "Balance first, then the main indexes, the wishlist and current holdings. Each company gets a small trend line, so direction is clear before the number is read.",
      },
      {
        image: investB, width: 831, height: 1188,
        alt: "1Invest discover page and stock detail screen with chart and buy and sell buttons",
        title: "Detail when you want it",
        body: "The stock screen pairs a large chart and time ranges with the key figures, then keeps buy and sell within thumb reach. Discover groups companies into themes people recognize.",
      },
      {
        image: investC, width: 827, height: 1188,
        alt: "1Invest stock list and buy order confirmation screen",
        title: "A clear end to every order",
        body: "After buying, the app confirms the amount, explains when the order will go through and offers the two most likely next steps.",
      },
    ],
    link: BEHANCE,
    metaTitle: "Stock Trading App Design: 1Invest Case Study | BySoban",
    metaDescription:
      "Inside 1Invest, a stock trading app design with a readable portfolio dashboard, charts and simple buy and sell flows. UI/UX by Soban Saeed.",
  },
  {
    slug: "realtora",
    name: "Realtora",
    kind: "Real estate website",
    category: "Website Design",
    service: "website-design",
    year: "2024",
    color: "#5ba7a4",
    summary:
      "A property website with filterable listings, detailed property pages and easy ways to reach an agent.",
    intro:
      "A property website that helps people narrow down homes quickly and contact an expert when they’re ready.",
    challenge:
      "Property sites compete on listings, but visitors leave when they can’t compare homes easily. The design had to make browsing fast, give each home a complete page and still build trust in the agency.",
    approach:
      "I used one consistent property card everywhere, with price, beds, baths and size always in the same spot. Property types work as one-tap filters, and a soft teal palette keeps the photography in charge.",
    scope: ["Home page", "Property listings", "Property detail pages", "About the agency", "Contact and locations"],
    image: realestateImg,
    hero: realestateFull,
    ogImage: "/og/realestate.jpg",
    details: [
      {
        image: realestateA, width: 1058, height: 1109,
        alt: "Realtora home page with a featured property and filterable listings",
        title: "Straight into the listings",
        body: "The first screen leads with a featured home and a “Find property” button. Listings follow on the same page, with property types as simple filters.",
      },
      {
        image: realestateC, width: 875, height: 1263,
        alt: "Realtora property detail page with gallery, amenities, price chart and map",
        title: "Everything about a home on one page",
        body: "Gallery, size, amenities, price history and location sit on a single page, with the price and reserve button up top.",
      },
      {
        image: realestateB, width: 879, height: 1263,
        alt: "Realtora about page and property listing grid",
        title: "The people behind the properties",
        body: "The about page explains the agency’s mission and values and shows completed projects, giving visitors a reason to trust it before they get in touch.",
      },
    ],
    link: BEHANCE,
    metaTitle: "Real Estate Website Design: Realtora Case Study | BySoban",
    metaDescription:
      "Realtora is a real estate website design with filterable listings, complete property pages and easy agent contact. UI/UX by Soban Saeed.",
  },
  {
    slug: "shoplify",
    name: "Shoplify",
    kind: "E-commerce app",
    category: "Mobile App Design",
    service: "mobile-app-design",
    year: "2023",
    color: "#272526",
    summary:
      "A mobile shopping app that covers the full journey, from discovering products to reviewing the cart and checking out.",
    intro:
      "A shopping app that takes people from browsing to checkout without getting in their way.",
    challenge:
      "A store selling fashion, beauty, electronics and furniture can feel cluttered on a phone. The app had to make a mixed catalogue easy to explore and keep the route to checkout short.",
    approach:
      "I kept the interface almost monochrome so the products bring the color. Categories sit at the top, every product can be added to the cart from its card, and the same four tabs are always available.",
    scope: ["Onboarding", "Home and categories", "Search and discovery", "Product pages and reviews", "Cart and checkout"],
    image: shoplifyImg,
    hero: shoplifyFull,
    ogImage: "/og/shoplify.jpg",
    details: [
      {
        image: shoplifyA, width: 1058, height: 1358,
        alt: "Shoplify home screen with categories, offers, latest items and popular sales",
        title: "A home screen made for browsing",
        body: "Categories, current offers, new items and popular sales are stacked in a clear order, and each product can go straight into the cart.",
      },
      {
        image: shoplifyC, width: 852, height: 1188,
        alt: "Shoplify product page with colors, sizes and reviews, next to the search screen",
        title: "Product pages that settle doubts",
        body: "Color, size, description and reviews are on one screen with the cart button always visible. Search remembers recent terms and suggests new ones.",
      },
      {
        image: shoplifyB, width: 855, height: 1188,
        alt: "Shoplify cart with quantities and total, next to an onboarding screen",
        title: "A cart that’s easy to change",
        body: "Quantities can be adjusted in place, chosen sizes and colors stay visible, and the total sits right above the checkout button.",
      },
    ],
    link: BEHANCE,
    metaTitle: "E-commerce App Design: Shoplify Case Study | BySoban",
    metaDescription:
      "Shoplify is a mobile shopping app design covering discovery, product pages, cart and checkout. UI/UX design by Soban Saeed.",
  },
];

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);
