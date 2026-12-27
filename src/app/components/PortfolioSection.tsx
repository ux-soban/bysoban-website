import { getProject } from "../../content/projects";
import { Button, Container, SectionHead, WorkGrid } from "./site/ui";

const featured = ["spinesync", "1invest", "shoplify", "eco-heera", "kubefinance", "realtora"].map(getProject);

export function PortfolioSection() {
  return (
    <section id="work" className="py-24 md:py-36">
      <Container>
        <SectionHead label="Selected work" text="Projects," muted="from clinics to crypto" />
        <div className="mt-14 md:mt-20"><WorkGrid projects={featured} detailed columns={3} /></div>
        <div className="mt-14 flex justify-center lg:mt-20"><Button to="/portfolio">See the full portfolio</Button></div>
      </Container>
    </section>
  );
}
