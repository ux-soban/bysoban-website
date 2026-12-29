import { useParams } from "react-router";
import { getProject } from "../../content/projects";
import { getService } from "../../content/services";
import { plans } from "../components/PricingSection";
import { ServiceScene } from "../components/ServiceScene";
import { Lit, Reveal, Statement, Title } from "../components/site/motion";
import { Breadcrumbs, Button, Container, CtaBand, FaqSection, ProcessSection, WorkGrid, SectionHead } from "../components/site/ui";
import { NotFoundPage } from "./NotFoundPage";

export function ServicePage() {
  const service = getService(useParams().slug);
  if (!service) return <NotFoundPage />;
  const work = service.projects.map((slug) => getProject(slug));
  const contact = `/contact?type=${encodeURIComponent(service.projectType)}`;

  return (
    <>
      <header className="overflow-hidden pt-32 pb-(--sec) md:pt-40">
        <Container>
          <Breadcrumbs items={[{ name: "Services", to: "/services" }, { name: service.name }]} />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Title as="h1" text={service.h1[0]} muted={service.h1[1]} mutedClass="text-brand" className="text-[clamp(2.5rem,6.1vw,6rem)] text-white" />
              <p className="mt-9 max-w-[50ch] text-lg leading-relaxed text-soft">{service.intro}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button to={contact}>Start a project</Button>
                <Button to="/portfolio" look="quiet">See my portfolio</Button>
              </div>
            </div>
            <Reveal className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
              <ServiceScene slug={service.slug} />
            </Reveal>
          </div>
        </Container>
      </header>

      <section className="sec sec-join">
        <Container>
          <Statement as="h2" text={service.fitTitle} className="max-w-[18ch] text-[clamp(2.1rem,5.6vw,5.2rem)] text-white" />
          <div className="mt-10 grid lg:grid-cols-12">
            <p className="max-w-[56ch] text-lg leading-[1.75] text-soft lg:col-span-6 lg:col-start-7">{service.fit}</p>
          </div>
        </Container>
      </section>

      <section className="bg-panel sec">
        <Container>
          <SectionHead label="Included" text="What I can" muted="design for you" />
          <ul className="mt-14 grid gap-2 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
            {service.designs.map((d, i) => (
              <Reveal as="li" key={d.title} delay={(i % 3) * 80} className="flex">
                <Lit className="step group flex min-h-56 w-full flex-col justify-between p-7 text-white">
                  <h3 className="text-[1.5rem] font-bold uppercase leading-none tracking-[-0.045em]">{d.title}</h3>
                  <p className="mt-10 leading-relaxed text-soft transition-colors duration-300 group-hover:text-ink">{d.body}</p>
                </Lit>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {service.build && (
        <section className="sec">
          <Container>
            <SectionHead label="Build" text="Design only," muted="or design and build" />
            <div className="mt-14 grid gap-2 md:mt-20 lg:grid-cols-2">
              {service.build.map((b, i) => (
                <Reveal key={b.title} delay={i * 80} className={`flex flex-col p-7 md:p-9 ${i ? "on-lime bg-brand text-ink" : "bg-card text-white"}`}>
                  <h3 className="title text-[clamp(2rem,3.6vw,3.2rem)]">{b.title}</h3>
                  <p className={`mt-5 max-w-[42ch] text-lg leading-relaxed ${i ? "font-medium" : "text-soft"}`}>{b.body}</p>
                  <ul className={`mb-9 mt-9 border-t ${i ? "border-ink/25" : "border-line"}`}>
                    {b.points.map((p) => (
                      <li key={p} className={`flex items-center gap-4 border-b py-3.5 font-medium ${i ? "border-ink/25" : "border-line"}`}>
                        <span aria-hidden="true" className={`slash ${i ? "" : "text-brand"}`} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-5">
                    <p className="text-xl font-bold tracking-[-0.03em]">{b.price}</p>
                    <Button to={`/contact?type=${encodeURIComponent(b.projectType)}`} look={i ? "lime" : undefined}>{i ? "Get a quote" : "Start a design"}</Button>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className={`sec ${service.build ? "sec-join" : ""}`}>
        <Container>
          <SectionHead label="Work" text={service.workTitle} />
          <div className="mt-14 md:mt-20"><WorkGrid projects={work} columns={work.length === 3 ? 3 : 2} /></div>
          <div className="mt-12 flex justify-center"><Button to="/portfolio" look="quiet">See the full portfolio</Button></div>
        </Container>
      </section>

      <ProcessSection />

      <section className="sec">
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

      <FaqSection join faqs={service.faqs} text="Good" muted="to know" />
      <CtaBand to={contact} />
    </>
  );
}
