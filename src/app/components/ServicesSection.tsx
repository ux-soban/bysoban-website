import { Link } from "react-router";
import { services } from "../../content/services";
import { Arrow, ArrowLink, Container, H2 } from "./site/ui";

const icons = [
  <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></>,
  <><rect x="5" y="2" width="14" height="20" rx="2" /><circle cx="12" cy="18" r="1" fill="#C8F04E" /></>,
  <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
];

const included = ["User research", "Wireframing", "Prototyping", "Usability testing", "Design systems"];

export function ServicesSection() {
  return (
    <section className="py-24">
      <Container>
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-brand" />
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-brand">What I Do</span>
        </div>
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <H2 className="max-w-sm">Services built for <span className="text-brand">real results.</span></H2>
          <p className="max-w-sm leading-relaxed text-soft">Rooted in research, refined through iteration and delivered with precision.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className="service-card group flex flex-col rounded-2xl border border-line bg-[#0d0d0d] p-8 transition-colors duration-300 hover:border-brand/40 hover:bg-[#121212]">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand/20 bg-brand/10">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C8F04E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[i]}</svg>
              </span>
              <h3 className="mt-8 text-[1.35rem] font-bold leading-snug text-white">{s.name}</h3>
              <p className="mb-8 mt-3 flex-1 leading-relaxed text-soft">{s.card}</p>
              <span className="inline-flex items-center gap-2 font-semibold text-brand">Learn more <Arrow /></span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-2xl leading-relaxed text-soft">
            Skills I bring to each project: <span className="text-white">{included.join(", ")}</span>.
          </p>
          <ArrowLink to="/services">All services</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
