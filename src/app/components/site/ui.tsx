import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Faq } from "../../../content/services";
import { process } from "../../../content/services";
import type { Project } from "../../../content/projects";
import { Drift, Reveal, Title } from "./motion";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-[min(84rem,calc(100%-2.5rem))] md:w-[min(84rem,calc(100%-5rem))] ${className}`}>{children}</div>;
}

function OutArrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 12l8-8M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/** Square arrow tile; the arrow flies out and back in when its .group is hovered. */
export function ArrowTile({ className = "h-9 w-9 bg-brand text-ink" }: { className?: string }) {
  return (
    <span className={`btn-arrow inline-flex flex-shrink-0 items-center justify-center ${className}`}>
      <OutArrow />
      <OutArrow />
    </span>
  );
}

const looks = {
  dark: { box: "bg-white text-ink", tile: "h-9 w-9 bg-brand text-ink" },
  quiet: { box: "bg-[#1f1f1f] text-white", tile: "h-9 w-9 bg-white text-ink" },
  lime: { box: "bg-ink text-white", tile: "h-9 w-9 bg-brand text-ink" },
};

export const buttonClass = (look: keyof typeof looks = "dark") =>
  `group inline-flex items-center justify-between gap-6 p-1.5 pl-5 text-[0.95rem] font-bold ${looks[look].box}`;

export function Button({ to, children, look = "dark" }: { to: string; children: ReactNode; look?: keyof typeof looks }) {
  return (
    <Link to={to} className={buttonClass(look)}>
      {children}
      <ArrowTile className={looks[look].tile} />
    </Link>
  );
}

/** Short section name with the logo's slanted bar. */
export function Label({ children, className = "text-soft" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[0.95rem] font-medium ${className}`}>
      <span aria-hidden="true" className="slash text-brand" />
      {children}
    </p>
  );
}

/** Section opening: name on the left, big two-tone headline offset to the right. */
export function SectionHead({ label, text, muted, onLime = false, children }: { label: string; text: string; muted?: string; onLime?: boolean; children?: ReactNode }) {
  return (
    <div className="grid gap-x-10 gap-y-7 lg:grid-cols-12">
      <Label className={`self-start lg:col-span-3 lg:pt-4 ${onLime ? "text-ink [&_.slash]:text-ink" : "text-soft"}`}>{label}</Label>
      <div className="lg:col-span-9">
        <Title text={text} muted={muted} mutedClass={onLime ? "text-[#5c7612]" : undefined} className={`max-w-[17ch] text-[clamp(2.3rem,5.6vw,5.2rem)] ${onLime ? "text-ink" : "text-white"}`} />
        {children}
      </div>
    </div>
  );
}

export function PageHead({ crumbs, text, muted, intro, children }: { crumbs: Crumb[]; text: string; muted?: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="pt-32 pb-16 md:pt-40 md:pb-24">
      <Container>
        <Breadcrumbs items={crumbs} />
        <Title as="h1" text={text} muted={muted} mutedClass="text-brand" className="max-w-[16ch] text-[clamp(2.6rem,8.2vw,8rem)] text-white" />
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12">
          {intro && <p className="max-w-[46ch] text-lg leading-relaxed text-soft lg:col-span-6 lg:col-start-7">{intro}</p>}
          {children && <div className="flex flex-wrap gap-3 lg:col-span-6 lg:col-start-7">{children}</div>}
        </div>
      </Container>
    </header>
  );
}

type Crumb = { name: string; to?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-3 text-[0.95rem] text-soft">
        {[{ name: "Home", to: "/" }, ...items].map((item, i) => (
          <li key={item.name} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden="true" className="slash text-brand" />}
            {item.to ? (
              <Link to={item.to} className="transition-colors hover:text-white">{item.name}</Link>
            ) : (
              <span aria-current="page" className="text-white">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The two slanted bars from the BySoban logo, used as windows onto project work. */
export function SlashArt({ images, id }: { images: [string, string]; id: string }) {
  const bars = [
    { x: 150, y: 20, h: 400, image: images[0] },
    { x: 318, y: 96, h: 400, image: images[1] },
  ];
  return (
    <svg viewBox="-28 30 566 456" className="h-auto w-full" aria-hidden="true">
      <defs>
        {bars.map((b, i) => (
          <clipPath key={i} id={`${id}-${i}`}>
            <rect x={b.x} y={b.y} width="138" height={b.h} rx="69" transform={`rotate(32 ${b.x + 69} ${b.y + b.h / 2})`} />
          </clipPath>
        ))}
      </defs>
      <rect x="34" y="250" width="54" height="210" rx="27" fill="#C8F04E" transform="rotate(32 61 355)" />
      {bars.map((b, i) => (
        <image key={i} href={b.image} x={b.x - 130} y={b.y} width="398" height={b.h} preserveAspectRatio="xMidYMin slice" clipPath={`url(#${id}-${i})`} />
      ))}
    </svg>
  );
}

type CardProps = {
  project: Project;
  eager?: boolean;
  heading?: "h2" | "h3";
  detailed?: boolean;
  /** Use the close-up in a tall frame instead of the full artwork. */
  tall?: boolean;
};

/** Framed project shot with a caption bar. Opens the project on Behance. */
export function ProjectCard({ project, eager = false, heading: Heading = "h3", detailed = false, tall = false }: CardProps) {
  const crop = tall && project.crop;
  return (
    <a href={project.link} target="_blank" rel="noopener noreferrer" data-cursor="Open on Behance" className="group block bg-card p-2.5 md:p-3">
      <div className="overflow-hidden" style={{ backgroundColor: project.color }}>
        <img
          src={crop || project.image}
          alt={`${project.name}, ${project.kind.toLowerCase()} design by Soban Saeed`}
          width={crop ? 1058 : 1200}
          height={crop ? 1270 : 721}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={`block w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 ${crop ? "aspect-[5/6]" : "h-auto"}`}
        />
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-4 bg-[#1f1f1f] py-2 pl-4 pr-2 transition-colors duration-300 group-hover:bg-brand md:mt-3">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-4">
          <Heading className="text-lg font-bold uppercase tracking-[-0.03em] text-white transition-colors duration-300 group-hover:text-ink">{project.name}</Heading>
          <p className="text-[0.9rem] text-soft transition-colors duration-300 group-hover:text-ink">{project.kind}</p>
        </div>
        <span className="sr-only">Opens on Behance in a new tab</span>
        <ArrowTile className="h-9 w-9 bg-brand text-ink group-hover:bg-ink group-hover:text-brand" />
      </div>
      {detailed && <p className="max-w-[52ch] px-1 pt-5 pb-3 leading-relaxed text-soft">{project.summary}</p>}
    </a>
  );
}

/** Staggered two-column arrangement whose cards drift at different speeds. */
export function WorkGrid({ projects, heading, detailed = false }: { projects: Project[]; heading?: "h2" | "h3"; detailed?: boolean }) {
  const slots = [
    { cls: "lg:col-span-7", amount: 30, tall: false },
    { cls: "lg:col-span-4 lg:col-start-9 lg:mt-44", amount: 130, tall: true },
    { cls: "lg:col-span-4 lg:col-start-2 lg:mt-8", amount: 110, tall: true },
    { cls: "lg:col-span-6 lg:col-start-7 lg:mt-52", amount: 40, tall: false },
    { cls: "lg:col-span-7 lg:mt-10", amount: 30, tall: false },
    { cls: "lg:col-span-4 lg:col-start-9 lg:mt-40", amount: 110, tall: true },
  ];
  return (
    <div className="grid gap-5 sm:grid-cols-2 sm:items-start lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10">
      {projects.map((p, i) => {
        const s = slots[i % slots.length];
        return (
          <Drift key={p.slug} amount={s.amount} className={s.cls}>
            <Reveal><ProjectCard project={p} tall={s.tall} heading={heading} detailed={detailed} eager={heading === "h2" && i < 1} /></Reveal>
          </Drift>
        );
      })}
    </div>
  );
}

export function FaqSection({ faqs, muted = "answered", text = "Questions,", onContactPage = false }: { faqs: Faq[]; text?: string; muted?: string; onContactPage?: boolean }) {
  return (
    <section id="faq" className="py-24 md:py-36">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Title text={text} muted={muted} className="text-[clamp(2.3rem,4.4vw,4.2rem)] text-white" />
            <p className="mt-7 max-w-sm leading-relaxed text-soft">
              {onContactPage ? "Quick answers to what people usually ask first." : "Can’t find what you need? Send me a message and I’ll reply within 24 hours."}
            </p>
            {!onContactPage && <div className="mt-8"><Button to="/contact" look="quiet">Ask a question</Button></div>}
          </div>
        </div>
        <div className="space-y-2 lg:col-span-7">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 50}>
              <details className="bg-card">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-6 text-[1.1rem] font-semibold leading-snug tracking-[-0.02em] text-white transition-colors hover:text-brand md:px-7">
                  {f.q}
                  <svg className="faq-mark flex-shrink-0 text-brand transition-transform duration-300" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </summary>
                <p className="max-w-[62ch] px-5 pb-7 leading-relaxed text-soft md:px-7">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="on-lime bg-brand py-24 md:py-36">
      <Container>
        <SectionHead onLime label="Process" text="How we’ll" muted="work together" />
        <ol className="mt-14 grid gap-2 sm:grid-cols-2 md:mt-20 lg:grid-cols-5">
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90} className="flex">
              <div className="step step-dark group flex min-h-[13.5rem] sm:min-h-[17rem] w-full flex-col p-6 text-white lg:min-h-[24rem]">
                <span aria-hidden="true" className="flex gap-[0.42em] text-[2rem] text-brand transition-colors duration-300 group-hover:text-ink">
                  {Array.from({ length: i + 1 }, (_, n) => <span key={n} className="slash" />)}
                </span>
                <h3 className="mt-auto pt-10 text-[1.45rem] font-bold uppercase leading-none tracking-[-0.045em]">{step.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-soft transition-colors duration-300 group-hover:text-ink lg:min-h-[8.2em]">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function CtaBand({ text = "Have a project in mind?", body = "Tell me what you’re building. I’ll reply within 24 hours with ideas and the package that fits.", to = "/contact" }: { text?: string; body?: string; to?: string }) {
  return (
    <section className="on-lime relative overflow-hidden bg-brand py-24 text-ink md:py-32">
      <span aria-hidden="true" className="absolute -top-40 right-[12%] hidden h-[34rem] w-32 rotate-[32deg] rounded-full bg-[#b9e23c] md:block" />
      <span aria-hidden="true" className="absolute right-[2%] top-24 hidden h-[34rem] w-32 rotate-[32deg] rounded-full bg-[#b9e23c] md:block" />
      <Container className="relative">
        <Title text={text} className="max-w-[12ch] text-[clamp(2.6rem,7.4vw,7rem)] text-ink" />
        <div className="mt-12 flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[42ch] text-lg font-medium leading-relaxed">{body}</p>
          <Button to={to} look="lime">Start a project</Button>
        </div>
      </Container>
    </section>
  );
}
