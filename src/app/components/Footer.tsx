import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { services } from "../../content/services";
import { social } from "../../content/social";
import { Container } from "./site/ui";

const pageLinks = [
  { name: "Work", to: "/work" },
  { name: "Services", to: "/services" },
  ...services.map((s) => ({ name: s.name, to: `/services/${s.slug}` })),
  { name: "About", to: "/about" },
  { name: "Pricing", to: "/#pricing" },
  { name: "FAQ", to: "/#faq" },
];

/** Giant contact link with the two logo bars as glass sliding over the lettering. */
function GetInTouch() {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const el = ref.current!;
    const [a, b] = el.querySelectorAll<HTMLElement>(".glass");
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      a.style.translate = `${x * 160}px ${y * 50}px`;
      b.style.translate = `${x * -110}px ${y * -50}px`;
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);
  return (
    <Link ref={ref} to="/contact" data-cursor="Start a project" className="relative block py-[9vw] text-center">
      <span className="whitespace-nowrap text-[15.2vw] font-bold leading-none tracking-[-0.07em] [word-spacing:0.1em] text-white">Get in touch</span>
      <span aria-hidden="true" className="glass left-[39%] top-[2%] h-[74%] w-[7.5vw]" />
      <span aria-hidden="true" className="glass left-[52%] top-[24%] h-[74%] w-[7.5vw]" />
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink">
      <Container className="pt-16 md:pt-24">
        <ul className="grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-3 lg:grid-cols-5">
          {social.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-5 font-semibold text-white transition-colors hover:text-brand lg:justify-start lg:gap-3">
                {s.name}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12l8-8M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.8" /></svg>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
      <GetInTouch />
      <Container className="pb-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-7">
            {pageLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="text-soft transition-colors hover:text-white">{l.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-[0.95rem] text-soft">
          <p>© 2026 BySoban. All rights reserved.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="cursor-pointer font-semibold text-white transition-colors hover:text-brand">Back to top</button>
        </div>
      </Container>
    </footer>
  );
}
