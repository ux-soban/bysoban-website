import { Statement } from "./site/motion";
import { Container } from "./site/ui";

/** Opening statement on the home page. */
export function StatementSection() {
  return (
    <section className="bg-brand py-28 md:py-44">
      <Container>
        <Statement
          text="I’m Soban, a UI/UX designer with 4+ years of experience. I take products that do a lot and make them feel simple to use, from trading dashboards to mobile checkouts."
          className="text-[clamp(1.7rem,4.5vw,4.3rem)] !leading-[1.04] text-ink"
        />
      </Container>
    </section>
  );
}
