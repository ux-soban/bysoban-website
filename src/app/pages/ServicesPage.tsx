import { Link } from "react-router";
import { getProject } from "../../content/projects";
import { homeFaqs, services } from "../../content/services";
import { Arrow, Breadcrumbs, Container, CtaBand, FaqSection, ProcessSection } from "../components/site/ui";

export function ServicesPage() {
  return (
    <>
      <header className="pt-36 pb-16">
        <Container>
          <Breadcrumbs items={[{ name: "Services" }]} />
          <h1 className="max-w-4xl text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
            UI/UX design services for <span className="text-brand">products people use</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
            Three things I design, start to finish. Research, wireframes and a clickable prototype are part of how I work on each of them.
          </p>
        </Container>
      </header>

      <Container className="pb-12">
        {services.map((s) => {
          const sample = getProject(s.projects[0])!;
          return (
            <Link key={s.slug} to={`/services/${s.slug}`} className="group grid items-center gap-8 border-t border-line py-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
              <div>
                <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] font-extrabold leading-tight tracking-[-0.025em] text-white transition-colors group-hover:text-brand">{s.name}</h2>
                <p className="mt-4 max-w-lg leading-relaxed text-soft">{s.card}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand">See what’s included <Arrow /></span>
              </div>
              <div className="overflow-hidden rounded-2xl" style={{ backgroundColor: sample.color }}>
                <img src={sample.image} alt={`${sample.name}, ${sample.kind.toLowerCase()} design`} width={1200} height={721} loading="lazy" decoding="async" className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
              </div>
            </Link>
          );
        })}
      </Container>

      <ProcessSection />
      <FaqSection faqs={homeFaqs} />
      <CtaBand />
    </>
  );
}
