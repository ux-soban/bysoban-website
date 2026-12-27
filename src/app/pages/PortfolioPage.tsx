import { useState } from "react";
import { projects, type ProjectType } from "../../content/projects";
import { Container, CtaBand, PageHead, WorkGrid } from "../components/site/ui";

const filters: [string, ProjectType | undefined][] = [["All", undefined], ["Websites", "Website"], ["Mobile apps", "Mobile app"], ["Dashboards", "Dashboard"]];

export function PortfolioPage() {
  const [type, setType] = useState<ProjectType>();
  const of = (t?: ProjectType) => projects.filter((p) => !t || p.type === t);
  return (
    <>
      <PageHead
        crumbs={[{ name: "Portfolio" }]}
        text="UI/UX portfolio,"
        muted="up close"
        intro="Websites, mobile apps and dashboards for property, finance, health and retail. Pick any project to open it on Behance."
      />
      <Container className="pb-28 md:pb-44">
        <div role="group" aria-label="Show projects by type" className="mb-10 flex flex-wrap gap-2 md:mb-14">
          {filters.map(([name, value]) => (
            <button key={name} type="button" aria-pressed={type === value} onClick={() => setType(value)} className="shot-filter">
              {name} <span>{of(value).length}</span>
            </button>
          ))}
        </div>
        <WorkGrid key={type ?? "all"} projects={of(type)} heading="h2" detailed columns={3} />
      </Container>
      <CtaBand text="Want yours on this page?" />
    </>
  );
}
