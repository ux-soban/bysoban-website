import { homeFaqs } from "../../content/services";
import { ServiceRows } from "../components/ServicesSection";
import { Container, CtaBand, FaqSection, PageHead, ProcessSection } from "../components/site/ui";

export function ServicesPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: "Services" }]}
        text="UI/UX design services"
        muted="for products people use"
        intro="Three things I design, start to finish. Research, wireframes and a clickable prototype are part of how I work on each of them."
      />
      <Container className="pb-(--sec)"><ServiceRows heading="h2" /></Container>
      <ProcessSection />
      <FaqSection faqs={homeFaqs} />
      <CtaBand />
    </>
  );
}
