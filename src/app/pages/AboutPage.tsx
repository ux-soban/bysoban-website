import { AboutCanvas } from "../components/AboutCanvas";
import { Reveal } from "../components/site/motion";
import { Button, Container, CtaBand, PageHead, ProcessSection, SectionHead } from "../components/site/ui";

const beliefs = [
  { title: "Solve first, style second", body: "I don’t design to impress. Every choice should help someone do what they came to do." },
  { title: "Decide with research", body: "I look at your users and goals before drawing anything, then test ideas while they’re still cheap to change." },
  { title: "Work in the open", body: "You see progress early and often, so there’s no big reveal and no surprises at the end." },
];

export function AboutPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: "About" }]}
        text="I’m Soban, a UI/UX designer who"
        muted="designs to solve"
        intro="For 4+ years I’ve designed digital products where looks and function pull in the same direction, from SaaS platforms and mobile apps to websites built to win customers. My background is in software engineering, so I can build the websites I design too. If you’re building something that matters to you, I’d like to hear about it."
      >
        <Button to="/contact">Work with me</Button>
        <Button to="/portfolio" look="quiet">See my portfolio</Button>
      </PageHead>

      <AboutCanvas photo link={false} head={false} />

      <ProcessSection />

      <section className="sec">
        <Container>
          <SectionHead label="Beliefs" text="What I believe" muted="about design" />
          <ul className="mt-14 border-t border-line md:mt-20">
            {beliefs.map((b) => (
              <Reveal as="li" key={b.title} className="grid gap-4 border-b border-line py-9 lg:grid-cols-12 lg:gap-10 lg:py-12">
                <h3 className="title text-[clamp(1.7rem,3.2vw,3rem)] text-white lg:col-span-7">{b.title}</h3>
                <p className="max-w-[46ch] text-lg leading-relaxed text-soft lg:col-span-5">{b.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
