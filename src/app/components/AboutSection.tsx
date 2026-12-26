import sobanPhoto from "../../images/soban.webp";
import { Reveal, Statement } from "./site/motion";
import { Button, Container, Label } from "./site/ui";

/** Opening statement on the home page. */
export function StatementSection() {
  return (
    <section className="py-28 md:py-44">
      <Container>
        <Statement
          text="I’m Soban, a UI/UX designer with 4+ years of experience. I take products that do a lot and make them feel simple to use, from trading dashboards to mobile checkouts."
          className="text-[clamp(1.7rem,4.5vw,4.3rem)] !leading-[1.04] text-white"
        />
      </Container>
    </section>
  );
}

const tools = ["Figma", "Prototyping", "User research", "Wireframing", "Usability testing", "Design systems"];

/** Facts, photo and tools in one mosaic. */
export function AboutGrid({ link = true }: { link?: boolean }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
      <Reveal className="flex min-h-64 flex-col justify-between bg-brand p-7 text-ink lg:col-span-4">
        <p className="title text-[clamp(4.5rem,8vw,7.5rem)] leading-none">4+</p>
        <p className="max-w-[26ch] text-lg font-semibold leading-snug">Years designing SaaS platforms, mobile apps and websites</p>
      </Reveal>
      <Reveal delay={80} className="relative min-h-[28rem] overflow-hidden bg-card lg:col-span-5 lg:row-span-2">
        <img src={sobanPhoto} alt="Soban Saeed, UI/UX designer based in Pakistan" width={1680} height={1119} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover grayscale transition-[filter] duration-700 hover:grayscale-0" />
      </Reveal>
      <Reveal delay={160} className="flex min-h-56 flex-col justify-between bg-card p-7 lg:col-span-3">
        <p className="title text-[clamp(2.6rem,4vw,3.8rem)] text-white">24 hours</p>
        <p className="leading-relaxed text-soft">The longest you’ll wait for a reply to your message.</p>
      </Reveal>
      <Reveal className="flex min-h-64 flex-col justify-between gap-8 bg-card p-7 lg:col-span-4">
        <Label>Skills and tools</Label>
        <ul className="flex flex-wrap gap-1.5">
          {tools.map((t) => <li key={t} className="bg-[#262626] px-3 py-1.5 font-medium text-white">{t}</li>)}
        </ul>
      </Reveal>
      <Reveal delay={160} className="flex min-h-56 flex-col items-start justify-between gap-8 bg-card p-7 sm:col-span-2 lg:col-span-3">
        <p className="text-lg font-medium leading-snug text-white">Based in Pakistan, working with startups, agencies and founders around the world.</p>
        {link && <Button to="/about" look="quiet">More about me</Button>}
      </Reveal>
    </div>
  );
}

export function AboutSection() {
  return (
    <section className="pb-24 md:pb-36">
      <Container><AboutGrid /></Container>
    </section>
  );
}
