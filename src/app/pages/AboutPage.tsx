import { Breadcrumbs, Button, Container, CtaBand, H2, ProcessSection } from "../components/site/ui";
import sobanPhoto from "../../images/soban.webp";

const beliefs = [
  { title: "Solve first, style second", body: "I don’t design to impress. Every choice should help someone do what they came to do." },
  { title: "Decide with research", body: "I look at your users and goals before drawing anything, then test ideas while they’re still cheap to change." },
  { title: "Work in the open", body: "You see progress early and often, so there’s no big reveal and no surprises at the end." },
];

const tools = ["Figma", "Prototyping", "User Research", "Wireframing", "Usability Testing", "Design Systems"];

export function AboutPage() {
  return (
    <>
      <header className="pt-36 pb-24">
        <Container>
          <Breadcrumbs items={[{ name: "About" }]} />
          <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
            <div className="self-center">
              <h1 className="text-[clamp(2.3rem,5.2vw,4rem)] font-extrabold leading-[1.07] tracking-[-0.03em] text-white">
                I’m Soban, a UI/UX designer who <span className="text-brand">designs to solve</span>
              </h1>
              <div className="mt-7 max-w-xl space-y-5 text-[1.05rem] leading-[1.8] text-soft">
                <p>For 4+ years I’ve designed digital products where looks and function pull in the same direction, from SaaS platforms and mobile apps to websites built to win customers.</p>
                <p>I’m based in Pakistan and work with startups, agencies and founders around the world. If you’re building something that matters to you, I’d like to hear about it.</p>
              </div>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button to="/contact">Work with me</Button>
                <Button to="/work" variant="outline">See my work</Button>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl border border-line bg-[#1a1a1a]" style={{ aspectRatio: "3 / 4" }}>
              <img src={sobanPhoto} alt="Soban Saeed, UI/UX designer" width={1680} height={1119} className="h-full w-full object-cover" />
            </div>
          </div>
        </Container>
      </header>

      <section className="bg-panel py-24">
        <Container>
          <H2>What I believe about design</H2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {beliefs.map((b) => (
              <div key={b.title} className="border-t border-line pt-7">
                <h3 className="text-xl font-bold text-white">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-soft">{b.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSection />

      <section className="border-t border-line py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <H2>Skills and tools</H2>
          <ul className="flex flex-wrap content-start gap-3">
            {tools.map((t) => <li key={t} className="rounded-full border border-line bg-[#141414] px-5 py-2.5 font-medium text-white">{t}</li>)}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
