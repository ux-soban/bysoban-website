import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router";
import logoImg from "../../mylogo.png";
import { NOT_FOUND_TITLE, SITE, pages } from "../../content/seo";
import { Footer } from "../components/Footer";

const links = [
  { name: "Work", to: "/work" },
  { name: "Services", to: "/services" },
  { name: "About", to: "/about" },
  { name: "Pricing", to: "/#pricing" },
];

export function Root() {
  const { pathname, hash, key } = useLocation();
  const [open, setOpen] = useState(false);

  // Page metadata is in the prerendered HTML; keep it in step on in-app navigation.
  useEffect(() => {
    const meta = pages[pathname];
    document.title = meta?.title ?? NOT_FOUND_TITLE;
    if (!meta) return;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + pathname);
  }, [pathname]);

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = (to: string) => ({ isActive }: { isActive: boolean }) => {
    const active = to.includes("#") ? pathname === "/" && hash === to.slice(1) : isActive;
    return active ? "text-white" : "text-soft hover:text-white";
  };

  return (
    <div className="site min-h-screen w-full bg-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:font-bold focus:text-ink">
        Skip to content
      </a>

      <div className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/90 backdrop-blur-lg">
        <div className="flex items-center justify-between px-6 py-4 md:px-8">
          <Link to="/" aria-label="BySoban home">
            <img src={logoImg} alt="BySoban" width={97} height={32} className="block h-8 w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={(s) => `text-[0.9rem] font-medium transition-colors ${linkClass(l.to)(s)}`}>
                {l.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/contact" className="rounded-full bg-brand px-5 py-2.5 text-[0.85rem] font-bold text-ink transition-colors hover:bg-[#d6f872]">
              Let’s talk
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d={open ? "M5 5l10 10M15 5L5 15" : "M3 7h14M3 13h14"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="h-[calc(100dvh-77px)] overflow-y-auto border-t border-white/5 bg-ink px-6 py-6 md:hidden">
          <ul>
            {[{ name: "Home", to: "/" }, ...links, { name: "Contact", to: "/contact" }].map((l) => (
              <li key={l.to} className="border-b border-line">
                <Link to={l.to} onClick={() => setOpen(false)} className="block py-5 text-2xl font-bold tracking-tight text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <main id="main">
        <Outlet />
      </main>

      <Footer />
      <ScrollRestoration />
    </div>
  );
}
