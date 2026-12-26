import { projects } from "../../content/projects";
import { Container, CtaBand, PageHead, WorkGrid } from "../components/site/ui";

export function WorkPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: "Work" }]}
        text="UI/UX projects,"
        muted="up close"
        intro="Websites and mobile apps for health, finance, property and retail. Open any project to see it in full on Behance."
      />
      <Container className="pb-28 md:pb-44">
        <WorkGrid projects={projects} heading="h2" detailed />
      </Container>
      <CtaBand text="Want yours" muted="on this page?" />
    </>
  );
}
