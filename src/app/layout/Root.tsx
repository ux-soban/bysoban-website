import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router";
import logoImg from "../../mylogo.png";
import { NOT_FOUND_TITLE, SITE, pages } from "../../content/seo";
import { EMAIL, social } from "../../content/social";
import { Footer } from "../components/Footer";
import { Cursor } from "../components/site/motion";

const links = [
  { name: "Work", to: "/work" },
  { name: "Services", to: "/services" },
  { name: "About", to: "/about" },
  { name: "Pricing", to: "/#pricing" },
];

export function Root() {
  const { pathname, hash, key } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const firstPath = useRef(pathname);
  const toggle = useRef<HTMLButtonElement>(null);
  const navigated = useRef(false);
  if (pathname !== firstPath.current) navigated.current = true;

  // Page metadata is in the prerendered HTML; keep it in step on in-app navigation.
  useEffect(() => {
    const meta = pages[pathname];
    document.title = meta?.title ?? NOT_FOUND_TITLE;
    if (!meta) return;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + pathname);
  }, [pathname]);

  useEffect(() => setOpen(false), [key]);

  // The header is lime while it sits on the home page hero, dark everywhere else.
  useEffect(() => {
    const read = () => {
      const hero = document.querySelector<HTMLElement>(".hero");
      setScrolled(scrollY > 30);
      setOverHero(!!hero && scrollY < hero.offsetHeight - 72);
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => {
      removeEventListener("scroll", read);
      removeEventListener("resize", read);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  const lime = pathname === "/" && overHero && !open;
  const isActive = (to: string, active: boolean) => (to.includes("#") ? pathname === "/" && hash === to.slice(1) : active);
  const linkClass = (to: string) => ({ isActive: a }: { isActive: boolean }) =>
    `font-semibold transition-opacity hover:opacity-100 ${isActive(to, a) ? (lime ? "underline decoration-2 underline-offset-8" : "text-brand") : lime ? "opacity-100 hover:underline underline-offset-8 decoration-2" : "opacity-80"}`;

  return (
    <div className="site min-h-screen w-full bg-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-5 focus:py-3 focus:font-bold focus:text-brand">
        Skip to content
      </a>

      <div
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${lime ? "on-lime text-ink" : "text-white"} ${
          open ? "bg-transparent" : lime ? (scrolled ? "bg-brand" : "bg-transparent") : "bg-ink"
        }`}
      >
        <div className="mx-auto grid h-[72px] grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_auto_1fr] md:px-10">
          <Link to="/" aria-label="BySoban home" className="justify-self-start">
            <img src={logoImg} alt="BySoban" width={97} height={32} className={`block h-8 w-auto ${lime ? "brightness-0" : ""}`} />
          </Link>
          <nav aria-label="Main" className={`hidden items-center gap-10 transition-opacity md:flex ${open ? "invisible opacity-0" : ""}`}>
            {links.map((l) => <NavLink key={l.to} to={l.to} className={linkClass(l.to)}>{l.name}</NavLink>)}
          </nav>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="-mr-2 flex h-12 w-14 cursor-pointer flex-col items-center justify-center gap-[9px] justify-self-end"
          >
            <span className={`h-[2.5px] w-9 bg-current transition-transform duration-300 ${open ? "translate-y-[5.75px] rotate-45" : ""}`} />
            <span className={`h-[2.5px] w-9 bg-current transition-transform duration-300 ${open ? "-translate-y-[5.75px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <div id="menu" className={`menu fixed inset-0 z-40 overflow-y-auto bg-card ${open ? "open" : ""}`}>
        <div className="grid min-h-full gap-12 px-5 pb-10 pt-28 md:px-10 lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-20">
          <nav aria-label="Menu">
            <ul>
              {[{ name: "Home", to: "/" }, ...links, { name: "Contact", to: "/contact" }].map((l) => (
                <li key={l.to} className="border-b border-line">
                  <Link to={l.to} onClick={() => setOpen(false)} className="group title flex items-center justify-between py-3 text-[clamp(2.4rem,min(8vw,11svh),6rem)] text-white transition-colors hover:text-brand">
                    <span className="transition-transform duration-300 group-hover:translate-x-4">{l.name}</span>
                    <svg className="h-6 w-6 transition-transform duration-300 group-hover:rotate-90 md:h-8 md:w-8" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 1v18M1 10h18" stroke="currentColor" strokeWidth="1.4" /></svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-7 lg:pb-4">
            <div>
              <p className="text-soft">Email</p>
              <a href={`mailto:${EMAIL}`} className="mt-1 block break-all text-lg font-semibold text-white hover:text-brand">{EMAIL}</a>
            </div>
            <div>
              <p className="text-soft">Availability</p>
              <p className="mt-1 text-lg font-semibold text-white">Open for new projects</p>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {social.map((s) => <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-brand">{s.name}</a></li>)}
            </ul>
          </div>
        </div>
      </div>

      {navigated.current && <div key={pathname} className="wipe" aria-hidden="true" />}

      <main id="main">
        <Outlet key={pathname} />
      </main>

      <Footer />
      <Cursor />
      <ScrollRestoration />
    </div>
  );
}
