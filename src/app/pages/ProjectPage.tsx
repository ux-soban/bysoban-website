import { Link, useParams } from "react-router";
import { getProject, projects } from "../../content/projects";
import { getService } from "../../content/services";
import { Arrow, Breadcrumbs, Container, CtaBand, H2 } from "../components/site/ui";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectPage() {
  const project = getProject(useParams().slug);
  if (!project) return <NotFoundPage />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const service = getService(project.service)!;

  return (
    <article>
      <header className="pt-36 pb-14">
        <Container>
          <Breadcrumbs items={[{ name: "Work", to: "/work" }, { name: project.name }]} />
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-20">
            <div>
              <h1 className="font-extrabold tracking-[-0.03em] text-white">
                <span className="block text-[clamp(3rem,9vw,6.4rem)] leading-[0.98]">{project.name}</span>
                <span className="mt-4 block text-[clamp(1.2rem,2.4vw,1.7rem)] font-bold leading-snug tracking-tight text-brand">{project.kind} design</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">{project.intro}</p>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-t border-line pt-6 text-[0.95rem]">
              <dt className="text-soft">Service</dt>
              <dd><Link to={`/services/${service.slug}`} className="border-b border-white/30 text-white transition-colors hover:border-brand hover:text-brand">{project.category}</Link></dd>
              <dt className="text-soft">Year</dt>
              <dd className="text-white">{project.year}</dd>
              <dt className="text-soft">Role</dt>
              <dd className="text-white">UI/UX design</dd>
            </dl>
          </div>
        </Container>
      </header>

      <div className="mx-auto max-w-[1400px] px-3 sm:px-6">
        <div className="overflow-hidden rounded-2xl sm:rounded-3xl" style={{ backgroundColor: project.color }}>
          <img src={project.hero} alt={`Overview of the ${project.name} ${project.kind.toLowerCase()} design`} width={2000} height={1202} className="block h-auto w-full" />
        </div>
      </div>

      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <H2>The challenge</H2>
            <p className="mt-6 max-w-[60ch] text-[1.05rem] leading-[1.8] text-soft">{project.challenge}</p>
          </div>
          <div>
            <H2>My approach</H2>
            <p className="mt-6 max-w-[60ch] text-[1.05rem] leading-[1.8] text-soft">{project.approach}</p>
          </div>
        </Container>
      </section>

      <section className="bg-panel py-24" aria-label="Design details">
        <Container className="space-y-24">
          {project.details.map((d, i) => (
            <div key={d.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div className={`flex justify-center overflow-hidden rounded-2xl ${i % 2 ? "lg:order-2" : ""}`} style={{ backgroundColor: project.color }}>
                <img src={d.image} alt={d.alt} width={d.width} height={d.height} loading="lazy" decoding="async" className="block h-auto max-h-[720px] w-full object-cover object-top" />
              </div>
              <div>
                <h3 className="text-[clamp(1.5rem,2.8vw,2.1rem)] font-extrabold leading-tight tracking-[-0.02em] text-white">{d.title}</h3>
                <p className="mt-5 max-w-[52ch] text-[1.05rem] leading-[1.8] text-soft">{d.body}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <H2>What I designed</H2>
          <div>
            <ul className="border-t border-line">
              {project.scope.map((s) => (
                <li key={s} className="border-b border-line py-4 text-lg font-semibold text-white">{s}</li>
              ))}
            </ul>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex items-center gap-2 font-semibold text-brand">
              <span className="border-b border-brand/40 pb-0.5 transition-colors group-hover:border-brand">More of my work on Behance</span>
              <Arrow />
            </a>
          </div>
        </Container>
      </section>

      <Container>
        <Link to={`/work/${next.slug}`} className="group grid items-center gap-8 border-t border-line pt-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
          <div>
            <p className="text-soft">Next project</p>
            <p className="mt-2 text-[clamp(2.2rem,6vw,4rem)] font-extrabold leading-tight tracking-[-0.03em] text-white transition-colors group-hover:text-brand">{next.name}</p>
            <p className="mt-1 text-lg text-soft">{next.kind}</p>
          </div>
          <div className="overflow-hidden rounded-2xl" style={{ backgroundColor: next.color }}>
            <img src={next.image} alt="" width={1200} height={721} loading="lazy" decoding="async" className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
          </div>
        </Link>
      </Container>

      <CtaBand title="Need something like this?" to={`/contact?type=${encodeURIComponent(service.projectType)}`} />
    </article>
  );
}
