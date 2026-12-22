import { useParams } from "react-router";
import { getProject } from "../../content/projects";
import { getService } from "../../content/services";
import { ArrowLink, Breadcrumbs, Button, Container, CtaBand, FaqSection, H2, ProcessSection, ProjectCard, SlashArt } from "../components/site/ui";
import { plans } from "../components/PricingSection";
import { NotFoundPage } from "./NotFoundPage";

export function ServicePage() {
  const service = getService(useParams().slug);
  if (!service) return <NotFoundPage />;
  const work = service.projects.map((slug) => getProject(slug)!);
  const contact = `/contact?type=${encodeURIComponent(service.projectType)}`;

  return (
    <>
      <header className="overflow-hidden pt-36 pb-20">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Breadcrumbs items={[{ name: "Services", to: "/services" }, { name: service.name }]} />
            <h1 className="text-[clamp(2.3rem,5vw,3.9rem)] font-extrabold leading-[1.07] tracking-[-0.03em] text-white">
              {service.h1[0]} <span className="text-brand">{service.h1[1]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">{service.intro}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to={contact}>Start a project</Button>
              <Button to="/work" variant="outline">See my work</Button>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[440px] lg:max-w-none">
            <SlashArt id={service.slug} images={[work[0].details[0].image, work[1].details[0].image]} />
          </div>
        </Container>
      </header>

      <section className="bg-panel py-24">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-20">
          <H2>{service.fitTitle}</H2>
          <p className="max-w-[60ch] text-[1.05rem] leading-[1.8] text-soft">{service.fit}</p>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <H2>What I can design for you</H2>
          <dl className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {service.designs.map((d) => (
              <div key={d.title} className="border-t border-line py-7">
                <dt className="text-lg font-bold text-white">{d.title}</dt>
                <dd className="mt-2 leading-relaxed text-soft">{d.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-panel py-24">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <H2>{service.workTitle}</H2>
            <ArrowLink to="/work">All projects</ArrowLink>
          </div>
          <div className={`grid gap-x-8 gap-y-12 ${work.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {work.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </Container>
      </section>

      <ProcessSection />

      <section className="border-t border-line py-24">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <H2>What you’ll receive</H2>
            <ul className="mt-9 space-y-4">
              {service.deliverables.map((d) => (
                <li key={d} className="flex gap-4 leading-relaxed text-white">
                  <span aria-hidden="true" className="mt-1 h-4 w-1.5 flex-shrink-0 rotate-[32deg] rounded-full bg-brand" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Packages</h2>
            <ul className="mt-6 border-t border-line">
              {plans.map((plan) => (
                <li key={plan.id} className="flex items-baseline justify-between gap-4 border-b border-line py-5">
                  <span>
                    <span className="font-semibold text-white">{plan.name}</span>
                    <span className="mt-1 block text-sm text-soft">{plan.features.find((f) => f.startsWith("Up to"))}</span>
                  </span>
                  <span className="text-2xl font-extrabold tracking-tight text-white">{plan.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7"><ArrowLink to="/#pricing">Compare packages</ArrowLink></div>
          </div>
        </Container>
      </section>

      <FaqSection faqs={service.faqs} title="Good to know" />
      <CtaBand to={contact} />
    </>
  );
}
