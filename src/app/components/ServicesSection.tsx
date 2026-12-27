import { Link } from "react-router";
import { getProject } from "../../content/projects";
import { services } from "../../content/services";
import { Lit, Reveal } from "./site/motion";
import { ArrowTile, Container, SectionHead, Shot } from "./site/ui";

/** Numbered service rows; used on the home page and the services overview. */
export function ServiceRows({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const [front, back] = s.projects.map(getProject);
        return (
          <Reveal as="li" key={s.slug} className="border-b border-line last:border-b-0">
            <Link to={`/services/${s.slug}`} data-cursor="See what’s included" className="group grid gap-8 py-10 lg:grid-cols-12 lg:gap-6 lg:py-14 [li:last-child>&]:pb-0">
              <span className="font-semibold text-soft lg:col-span-1 lg:pt-2">0{i + 1}</span>
              <div className="lg:col-span-6">
                <Heading className="title flex items-start justify-between gap-6 text-[clamp(1.9rem,3.6vw,3.4rem)] text-white transition-colors duration-300 group-hover:text-brand">
                  {s.name}
                  <ArrowTile className="mt-1 h-10 w-10 bg-brand text-ink lg:hidden" />
                </Heading>
                <p className="mt-5 max-w-[46ch] leading-relaxed text-soft">{s.card}</p>
                <ul className="mt-7 flex flex-wrap gap-1.5">
                  {s.designs.slice(0, 5).map((d) => (
                    <li key={d.title} className="bg-[#1f1f1f] px-3 py-1.5 text-[0.85rem] font-medium text-white">{d.title}</li>
                  ))}
                </ul>
              </div>
              <Lit stay className="relative self-center lg:col-span-4 lg:col-start-9">
                <Shot project={front} />
                <div aria-hidden="true" className="swap absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:polygon(0_0,0_0,-40%_100%,-40%_100%)] group-hover:[clip-path:polygon(0_0,140%_0,100%_100%,-40%_100%)]"><Shot project={back} eager /></div>
              </Lit>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}

export function ServicesSection() {
  return (
    <section className="sec">
      <Container>
        <SectionHead label="Services" text="Design services" muted="for products people use" />
        <div className="mt-14 md:mt-20"><ServiceRows /></div>
      </Container>
    </section>
  );
}
