import { useParams } from "react-router";
import { getProject } from "../../content/projects";
import { getService } from "../../content/services";
import { plans } from "../components/PricingSection";
import { Reveal, Statement, Title } from "../components/site/motion";
import { Breadcrumbs, Button, Container, CtaBand, FaqSection, ProcessSection, ProjectCard, SectionHead, SlashArt } from "../components/site/ui";
import { NotFoundPage } from "./NotFoundPage";

export function ServicePage() {
  const service = getService(useParams().slug);
  if (!service) return <NotFoundPage />;
  const work = service.projects.map((slug) => getProject(slug));
  const contact = `/contact?type=${encodeURIComponent(service.projectType)}`;

  return (
    <>
      <header className="overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <Container>
          <Breadcrumbs items={[{ name: "Services", to: "/services" }, { name: service.name }]} />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Title as="h1" text={service.h1[0]} muted={service.h1[1]} mutedClass="text-brand" className="text-[clamp(2.5rem,6.1vw,6rem)] text-white" />
              <p className="mt-9 max-w-[50ch] text-lg leading-relaxed text-soft">{service.intro}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button to={contact}>Start a project</Button>
                <Button to="/work" look="quiet">See my work</Button>
              </div>
            </div>
            <Reveal className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
              <SlashArt id={service.slug} images={[work[0].crop!, work[1].crop!]} />
            </Reveal>
          </div>
        </Container>
      </header>

      <section className="border-t border-line py-24 md:py-36">
        <Container>
          <Statement as="h2" text={service.fitTitle} className="max-w-[18ch] text-[clamp(2.1rem,5.6vw,5.2rem)] text-white" />
          <div className="mt-10 grid lg:grid-cols-12">
            <p className="max-w-[56ch] text-lg leading-[1.75] text-soft lg:col-span-6 lg:col-start-7">{service.fit}</p>
          </div>
        </Container>
      </section>

      <section className="bg-panel py-24 md:py-36">
        <Container>
          <SectionHead label="Included" text="What I can" muted="design for you" />
          <dl className="mt-14 grid gap-2 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
            {service.designs.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 80} className="flex">
                <div className="step group flex min-h-56 w-full flex-col justify-between p-7 text-white">
                  <dt className="text-[1.5rem] font-bold uppercase leading-none tracking-[-0.045em]">{d.title}</dt>
                  <dd className="mt-10 leading-relaxed text-soft transition-colors duration-300 group-hover:text-ink">{d.body}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-24 md:py-36">
        <Container>
          <SectionHead label="Work" text={service.workTitle} />
          <div className={`mt-14 grid gap-5 md:mt-20 ${work.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {work.map((p, i) => <Reveal key={p.slug} delay={i * 90}><ProjectCard project={p} /></Reveal>)}
          </div>
          <div className="mt-12"><Button to="/work" look="quiet">All projects</Button></div>
        </Container>
      </section>

      <ProcessSection />

      <section className="py-24 md:py-36">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Title text="What you’ll" muted="receive" className="text-[clamp(2.3rem,4.4vw,4.2rem)] text-white" />
            <ul className="mt-10 max-w-2xl border-t border-line">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-5 border-b border-line py-5 text-lg font-medium text-white">
                  <span aria-hidden="true" className="slash text-brand" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <Reveal className="on-lime self-start bg-brand p-7 text-ink md:p-9 lg:col-span-5">
            <h2 className="text-2xl font-bold uppercase tracking-[-0.045em]">Packages</h2>
            <ul className="mb-9 mt-6 border-t border-ink/25">
              {plans.map((plan) => (
                <li key={plan.id} className="flex items-center justify-between gap-4 border-b border-ink/25 py-5">
                  <span>
                    <span className="font-bold">{plan.name}</span>
                    <span className="block font-medium">{plan.features.find((f) => f.startsWith("Up to"))}</span>
                  </span>
                  <span className="title text-[2.6rem]">{plan.price}</span>
                </li>
              ))}
            </ul>
            <Button to="/#pricing" look="lime">Compare packages</Button>
          </Reveal>
        </Container>
      </section>

      <div className="border-t border-line"><FaqSection faqs={service.faqs} text="Good" muted="to know" /></div>
      <CtaBand to={contact} />
    </>
  );
}
