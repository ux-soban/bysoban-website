import { projects } from "../../content/projects";
import { Breadcrumbs, Container, CtaBand, ProjectCard } from "../components/site/ui";

export function WorkPage() {
  return (
    <>
      <header className="pt-36 pb-16">
        <Container>
          <Breadcrumbs items={[{ name: "Work" }]} />
          <h1 className="max-w-4xl text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
            UI/UX projects, <span className="text-brand">up close</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
            Websites and mobile apps for health, finance, property and retail. Open one to see the screens and the thinking behind them.
          </p>
        </Container>
      </header>
      <Container className="grid gap-x-8 gap-y-16 pb-12 md:grid-cols-2">
        {projects.map((p, i) => <ProjectCard key={p.slug} project={p} eager={i < 2} heading="h2" />)}
      </Container>
      <CtaBand title="Want yours on this page?" />
    </>
  );
}
