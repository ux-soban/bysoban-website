import { projects } from "../../content/projects";
import { ArrowLink, Container, H2, ProjectCard } from "./site/ui";

export function PortfolioSection() {
  return (
    <section id="work" className="bg-panel py-24">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-brand">Portfolio</span>
            </div>
            <H2>Selected UI/UX projects</H2>
          </div>
          <ArrowLink to="/work">All projects</ArrowLink>
        </div>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.slice(0, 4).map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </Container>
    </section>
  );
}
