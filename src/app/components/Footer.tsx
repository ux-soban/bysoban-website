import { Link } from "react-router";
import { services } from "../../content/services";
import { social, whatsapp } from "../../content/social";
import { Container } from "./site/ui";

const pageLinks = [
  { name: "Portfolio", to: "/portfolio" },
  { name: "Services", to: "/services" },
  ...services.map((s) => ({ name: s.name, to: `/services/${s.slug}` })),
  { name: "About", to: "/about" },
  { name: "Pricing", to: "/#pricing" },
  { name: "FAQ", to: "/#faq" },
];

/** Giant contact link. The logo bars sit behind the lettering, never over it. */
function GetInTouch() {
  return (
    <div className="relative py-[8vw]">
      <span aria-hidden="true" className="absolute left-[37%] top-[4%] h-[78%] w-[8vw] rotate-[32deg] rounded-full bg-[#1b2010]" />
      <span aria-hidden="true" className="absolute left-[53%] top-[18%] h-[78%] w-[8vw] rotate-[32deg] rounded-full bg-[#1b2010]" />
      <Link to="/contact" className="big-link relative mx-auto block w-fit whitespace-nowrap text-[15.2vw] font-bold leading-none tracking-[-0.07em] text-white transition-colors duration-300 [word-spacing:0.1em] hover:text-brand">
        Get in touch
      </Link>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink">
      <Container className="pt-(--sec)">
        <ul className="grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-3 lg:grid-cols-6">
          {[...social, whatsapp].map((s) => (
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
