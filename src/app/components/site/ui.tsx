import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Faq } from "../../../content/services";
import { process } from "../../../content/services";
import type { Project } from "../../../content/projects";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-[min(72rem,calc(100%-3rem))] ${className}`}>{children}</div>;
}

export function Button({ to, children, variant = "solid" }: { to: string; children: ReactNode; variant?: "solid" | "outline" }) {
  const look =
    variant === "solid"
      ? "bg-brand text-ink font-bold hover:bg-[#d6f872]"
      : "border border-white/25 text-white font-semibold hover:border-brand hover:text-brand";
  return (
    <Link to={to} className={`inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[0.95rem] transition-colors duration-200 ${look}`}>
      {children}
    </Link>
  );
}

export function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2 font-semibold text-brand">
      <span className="border-b border-brand/40 pb-0.5 transition-colors group-hover:border-brand">{children}</span>
      <Arrow />
    </Link>
  );
}

export function Arrow() {
  return (
    <svg className="transition-transform duration-200 group-hover:translate-x-1" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function OutArrow() {
  return (
    <svg className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 11l8-8M5 3h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2.5 text-sm text-soft">
        {[{ name: "Home", to: "/" }, ...items].map((item, i) => (
          <li key={item.name} className="flex items-center gap-2.5">
            {i > 0 && <span aria-hidden="true" className="h-3.5 w-[3px] rotate-[24deg] rounded-full bg-white/20" />}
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

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-white font-extrabold leading-[1.12] tracking-[-0.025em] text-[clamp(1.9rem,3.8vw,2.9rem)] ${className}`}>
      {children}
    </h2>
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
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width="138" height={b.h} rx="69" fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="1.5" transform={`rotate(32 ${b.x + 69} ${b.y + b.h / 2})`} />
      ))}
    </svg>
  );
}

export function ProjectCard({ project, eager = false, heading: Heading = "h3", detailed = false }: { project: Project; eager?: boolean; heading?: "h2" | "h3"; detailed?: boolean }) {
  return (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="overflow-hidden rounded-2xl" style={{ backgroundColor: project.color }}>
        <img
          src={project.image}
          alt={`${project.name}, ${project.kind.toLowerCase()} design by Soban Saeed`}
          width={1200}
          height={721}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <Heading className="text-xl font-bold leading-snug text-white transition-colors group-hover:text-brand">{project.name}</Heading>
          <p className="mt-1 text-[0.95rem] text-soft">{project.kind}</p>
        </div>
        <span className="mt-1 inline-flex flex-shrink-0 items-center gap-2 text-[0.95rem] font-semibold text-white transition-colors group-hover:text-brand">
          Behance <OutArrow />
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </div>
      {detailed && <p className="mt-3 max-w-[52ch] leading-relaxed text-soft">{project.summary}</p>}
    </a>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t border-line">
      {faqs.map((f) => (
        <details key={f.q} className="border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[1.05rem] font-semibold leading-snug text-white transition-colors hover:text-brand">
            {f.q}
            <svg className="faq-mark mt-0.5 flex-shrink-0 text-brand transition-transform duration-200" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="max-w-[62ch] pb-7 pr-10 leading-relaxed text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ faqs, title = "Questions, answered", onContactPage = false, className = "bg-panel" }: { faqs: Faq[]; title?: string; onContactPage?: boolean; className?: string }) {
  return (
    <section id="faq" className={`py-24 ${className}`}>
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div>
          <H2>{title}</H2>
          {onContactPage ? (
            <p className="mt-5 max-w-sm leading-relaxed text-soft">Quick answers to what people usually ask first.</p>
          ) : (
            <>
              <p className="mt-5 max-w-sm leading-relaxed text-soft">Can’t find what you need? Send me a message and I’ll reply within 24 hours.</p>
              <div className="mt-7"><ArrowLink to="/contact">Ask a question</ArrowLink></div>
            </>
          )}
        </div>
        <FaqList faqs={faqs} />
      </Container>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="py-24">
      <Container>
        <H2 className="max-w-xl">How we’ll work together</H2>
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((step, i) => (
            <li key={step.title} className="relative border-t border-line pt-6">
              <span aria-hidden="true" className={`absolute -top-px left-0 h-px bg-brand ${i === 0 ? "w-full" : "w-10"}`} />
              <h3 className="text-lg font-bold text-white"><span className="mr-2 text-brand">{i + 1}.</span>{step.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function CtaBand({ title = "Have a project in mind?", body = "Tell me what you’re building. I’ll reply within 24 hours with ideas and the package that fits.", to = "/contact" }: { title?: string; body?: string; to?: string }) {
  return (
    <section className="px-6 py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-brand px-8 py-14 sm:px-14 sm:py-16">
        <span aria-hidden="true" className="absolute -top-28 right-[34%] hidden h-80 w-20 rotate-[32deg] rounded-full bg-ink/[0.07] lg:block" />
        <span aria-hidden="true" className="absolute right-[26%] top-20 hidden h-80 w-20 rotate-[32deg] rounded-full bg-ink/[0.07] lg:block" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-xl text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-ink">{title}</h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink/80">{body}</p>
          </div>
          <Link to={to} className="inline-flex flex-shrink-0 items-center justify-center self-start rounded-full bg-ink px-8 py-4 font-bold text-brand transition-colors hover:bg-[#1c1c1c] lg:self-auto">
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
