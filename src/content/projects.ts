import chiropracticImg from "../images/chiropractic.webp";
import chiropracticCrop from "../images/work/chiropractic-a.webp";
import xlyImg from "../images/xly.webp";
import xlyCrop from "../images/work/xly-a.webp";
import ecoheraImg from "../images/ecohera.webp";
import ecoheraCrop from "../images/work/ecohera-a.webp";
import investImg from "../images/invest.webp";
import investCrop from "../images/work/invest-a.webp";
import realestateImg from "../images/realestate.webp";
import shoplifyImg from "../images/shoplify.webp";
import shoplifyCrop from "../images/work/shoplify-a.webp";

export type Project = {
  slug: string;
  name: string;
  kind: string;
  /** Background color of the project artwork, shown while the image loads. */
  color: string;
  summary: string;
  image: string;
  /** Close-up used inside the slanted bars on service pages. */
  crop?: string;
  /** Behance page the project card opens. */
  link: string;
};

// Swap this for the project's own Behance URL on each entry when available.
const BEHANCE = "https://www.behance.net/sobansaeed";

export const projects: Project[] = [
  {
    slug: "spinesync",
    name: "SpineSync",
    kind: "Chiropractic website",
    color: "#283a35",
    summary:
      "A calm, multi-page website for a chiropractic clinic, with treatment pages, a wellness blog and an appointment button always in reach.",
    image: chiropracticImg,
    crop: chiropracticCrop,
    link: BEHANCE,
  },
  {
    slug: "xly",
    name: "XLY",
    kind: "Crypto betting app",
    color: "#04130c",
    summary:
      "A dark, focused mobile app for a crypto sports betting platform, covering sign-in, a Bitcoin wallet and full bet history.",
    image: xlyImg,
    crop: xlyCrop,
    link: BEHANCE,
  },
  {
    slug: "eco-heera",
    name: "Eco Heera",
    kind: "Lab-grown diamond store",
    color: "#00957d",
    summary:
      "An online store for a sustainable diamond brand, with a filterable catalogue, a step-by-step ring builder and an editorial brand story.",
    image: ecoheraImg,
    crop: ecoheraCrop,
    link: BEHANCE,
  },
  {
    slug: "1invest",
    name: "1Invest",
    kind: "Stock trading app",
    color: "#3878fb",
    summary:
      "A bright, readable trading app for stocks and crypto, with a portfolio dashboard, live-style charts and simple buy and sell flows.",
    image: investImg,
    crop: investCrop,
    link: BEHANCE,
  },
  {
    slug: "realtora",
    name: "Realtora",
    kind: "Real estate website",
    color: "#5ba7a4",
    summary:
      "A property website with filterable listings, detailed property pages and easy ways to reach an agent.",
    image: realestateImg,
    link: BEHANCE,
  },
  {
    slug: "shoplify",
    name: "Shoplify",
    kind: "E-commerce app",
    color: "#272526",
    summary:
      "A mobile shopping app that covers the full journey, from discovering products to reviewing the cart and checking out.",
    image: shoplifyImg,
    crop: shoplifyCrop,
    link: BEHANCE,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)!;
