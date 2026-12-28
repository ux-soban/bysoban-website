export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  /** Matches an option in the contact form's project type field. */
  projectType: string;
  card: string;
  h1: [string, string];
  intro: string;
  fitTitle: string;
  fit: string;
  designs: { title: string; body: string }[];
  deliverables: string[];
  /** Two ways to order: design only, or design and build. */
  build?: { title: string; body: string; price: string; points: string[]; projectType: string }[];
  workTitle: string;
  projects: string[];
  faqs: Faq[];
  metaTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "saas-design",
    name: "Web App & SaaS Design",
    projectType: "Web App & SaaS",
    card: "Dashboards, onboarding and complex workflows, turned into a product people can pick up quickly.",
    h1: ["SaaS design that makes", "complex products feel simple"],
    intro:
      "I design web apps and SaaS products for startups and agencies: clear dashboards, onboarding that gets people started, and interfaces your developers can build from.",
    fitTitle: "Your product does a lot. It shouldn’t feel like it.",
    fit: "SaaS products grow one feature at a time, and the interface usually pays for it. I look at what your users are trying to get done, then organize screens, navigation and data around those tasks. That applies whether you’re starting from an idea or untangling a product that’s already live.",
    designs: [
      { title: "Dashboards", body: "The numbers that matter first, with detail one step away." },
      { title: "Onboarding", body: "A first session that leads to something useful, not a long tour." },
      { title: "Tables and data views", body: "Filters, sorting and bulk actions that stay readable with real data." },
      { title: "Settings and permissions", body: "Roles, billing and account pages people can find their way around." },
      { title: "Core workflows", body: "Multi-step tasks broken into screens that are hard to get lost in." },
      { title: "Empty and error states", body: "The in-between moments that decide whether a product feels finished." },
    ],
    deliverables: [
      "User flows and page structure",
      "Wireframes to agree on before visual design",
      "High-fidelity, responsive screens",
      "A clickable Figma prototype",
      "Reusable components and styles",
      "An organized Figma source file for handover",
    ],
    workTitle: "Data-heavy screens I’ve designed",
    projects: ["anew", "v2gconnect"],
    faqs: [
      { q: "Can you redesign a SaaS product that’s already live?", a: "Yes. I start by going through the current product and the problems you’re seeing, then agree with you on which flows to redesign first. You don’t have to change everything at once." },
      { q: "Will my developers be able to work from the files?", a: "Yes. You get an organized Figma source file with components, styles and the main states of each screen, so your team can inspect and build from it." },
      { q: "Which package fits a SaaS product?", a: "Growth covers up to 15 screens and a design system, which suits a focused product or a first version. Premium covers up to 30 screens. If you need more, send me the details and I’ll quote for it." },
    ],
    metaTitle: "SaaS UI/UX Designer for Dashboards & Web Apps | BySoban",
    metaDescription:
      "SaaS and web app design for startups and agencies: dashboards, onboarding and workflows, delivered as build-ready Figma files. Packages from $149.",
  },
  {
    slug: "mobile-app-design",
    name: "Mobile App Design",
    projectType: "Mobile App Design",
    card: "iOS and Android app screens with clear flows, from the first tap to the finished task.",
    h1: ["Mobile app design", "people find easy to use"],
    intro:
      "I design iOS and Android apps for trading, shopping and more. You get clear flows, polished screens and a prototype you can hold in your hand before anyone writes code.",
    fitTitle: "Small screen, short attention, one clear next step.",
    fit: "People use apps while doing something else. I plan each screen around a single job, keep the main action within reach and cut what doesn’t help. You can try the flow as a prototype on your own phone early, while changes are still quick.",
    designs: [
      { title: "Onboarding and sign-in", body: "A quick start, with a good reason for everything you ask." },
      { title: "Home screens", body: "The most-used actions and information, in the right order." },
      { title: "Checkout and payments", body: "Short, reassuring steps when money is involved." },
      { title: "Search and discovery", body: "Categories, filters and results that suit a thumb." },
      { title: "Profiles and activity", body: "History, status and settings that are easy to check." },
      { title: "iOS and Android details", body: "Patterns that feel familiar on each platform." },
    ],
    deliverables: [
      "User flows for the main tasks",
      "Wireframes for every key screen",
      "High-fidelity app screens",
      "A clickable prototype for your phone",
      "Reusable components and styles",
      "An organized Figma source file for handover",
    ],
    workTitle: "Apps I’ve designed",
    projects: ["shoplify", "1invest", "kubefinance"],
    faqs: [
      { q: "Do you design for both iOS and Android?", a: "Yes. We can design one shared interface that works on both, or adjust key patterns for each platform. I’ll recommend an option based on how your app will be built." },
      { q: "Can I try the app before it’s developed?", a: "Yes. I build a clickable Figma prototype you can open on your phone, share with your team or show to investors." },
      { q: "How many screens does an app need?", a: "It depends on the features. Starter covers up to 5 screens, Growth up to 15 and Premium up to 30. Send me your feature list and I’ll help you estimate." },
    ],
    metaTitle: "Mobile App UI/UX Designer for iOS & Android | BySoban",
    metaDescription:
      "Mobile app design for iOS and Android: user flows, polished screens and clickable prototypes. See trading, shopping and finance app designs.",
  },
  {
    slug: "website-design",
    name: "Website Design",
    projectType: "Website Design",
    card: "Marketing sites, stores and landing pages that explain what you do and lead visitors to act. Design only, or designed and built.",
    h1: ["Website design that turns", "visitors into inquiries"],
    intro:
      "I design websites for clinics, stores, property businesses and startups. Every page has a clear message, a clear next step and a look that belongs to your brand. Take the design to your own developer, or have me build the site too.",
    fitTitle: "A good-looking site still has to explain itself.",
    fit: "Visitors decide quickly whether a site is for them. I work out what they need to know, in what order, and design each page around that. The result is a site that looks like your business and makes the next step obvious, whether that’s booking, buying or getting in touch.",
    designs: [
      { title: "Home pages", body: "Who you are, what you offer and what to do next, without scrolling for it." },
      { title: "Landing pages", body: "One offer, one audience and one action." },
      { title: "Service pages", body: "Clear explanations that answer questions before they’re asked." },
      { title: "Online stores", body: "Catalogues, product pages and carts that are easy to shop." },
      { title: "Listings and filters", body: "Properties, products or people, simple to narrow down." },
      { title: "Mobile layouts", body: "Designed for phones on purpose, not squeezed to fit." },
    ],
    deliverables: [
      "Page structure and content order",
      "Wireframes to agree on before visual design",
      "High-fidelity desktop and mobile layouts",
      "A clickable Figma prototype",
      "Reusable components and styles",
      "An organized Figma source file for handover",
    ],
    build: [
      { title: "Design only", body: "For when you already have a developer. You get everything they need to build from.", price: "From $149", points: ["Desktop and mobile layouts", "A clickable Figma prototype", "An organized Figma source file"], projectType: "Website Design" },
      { title: "Design and build", body: "For when you want one person from first sketch to finished site. I design it, then build it.", price: "Quoted per project", points: ["Everything in design only", "A working website for phones and desktops", "Page titles and descriptions for Google", "Put live on your own domain"], projectType: "Website Design & Build" },
    ],
    workTitle: "Websites I’ve designed",
    projects: ["spinesync", "eco-heera", "realtora"],
    faqs: [
      { q: "How do you build the websites?", a: "I design the site in Figma first. Once you’ve approved it, I build it with AI-assisted tools and my software engineering background, then test it on phones and desktops before it goes live." },
      { q: "Can you redesign my existing website?", a: "Yes. Send me the link and tell me what isn’t working. I’ll suggest what to keep, what to change and which package fits." },
      { q: "Will the design work on phones?", a: "Yes. Responsive design is part of every package, so you get layouts for desktop and mobile." },
      { q: "Do I need my content ready before we start?", a: "It helps, but it isn’t required. A rough outline of your services and goals is enough to plan the pages, and we can refine the wording as the design takes shape." },
    ],
    metaTitle: "Website Designer for Clinics, Stores & Startups | BySoban",
    metaDescription:
      "Website design that leads visitors to act, with the build included if you need it. See clinic, jewelry and real estate designs. Design from $149.",
  },
];

export const getService = (slug?: string) => services.find((s) => s.slug === slug);

export const process = [
  { title: "Understand", body: "We talk through your goals, your users and what the project has to achieve." },
  { title: "Wireframe", body: "I map the flows and page structure, so we agree on the plan before the polish." },
  { title: "Design", body: "I turn the approved wireframes into finished screens in your brand’s style." },
  { title: "Prototype", body: "You click through the design as if it were real, and we refine what doesn’t feel right." },
  { title: "Hand over", body: "You get the organized Figma source file, ready for development." },
];

export const homeFaqs: Faq[] = [
  { q: "What do I get at the end of a project?", a: "You get finished, responsive screens in an organized Figma source file. Growth and Premium also include a design system, so new pages stay consistent as you grow." },
  { q: "How long does a project take?", a: "Starter projects are delivered in 5 days and Growth projects in 10 days. For Premium projects, we agree on the timeline once I know the scope." },
  { q: "What does “unlimited revisions” mean?", a: "I keep refining the screens in your package until you’re happy with them. New screens or features that weren’t part of the original scope are quoted separately." },
  { q: "Do you build the website or app too?", a: "I can build websites. The packages cover design, so I quote the build separately once we know what the site needs. For apps and SaaS products, you receive a Figma file your developers can build from." },
  { q: "Which package should I choose?", a: "Count your screens. Starter covers up to 5, Growth up to 15 and Premium up to 30. If you’re not sure, send me a short description and I’ll point you to the right one." },
  { q: "Do you work with clients outside Pakistan?", a: "Yes. I’m based in Pakistan and work with startups, agencies and founders around the world." },
];
