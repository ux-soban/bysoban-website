import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { projects } from "../../content/projects";
import cutout from "../../images/soban-cutout.webp";
import { ArrowTile } from "./site/ui";

const NAME = ["Soban", "Saeed"];

function Name() {
  let n = 0;
  return (
    <>
      {NAME.map((word, i) => (
        <span key={word} className="block lg:inline">
          {i > 0 && <span className="hidden lg:inline-block lg:w-[0.24em]" />}
          {[...word].map((letter) => (
            <span key={n} style={{ animationDelay: `${250 + n++ * 45}ms` }}>{letter}</span>
          ))}
        </span>
      ))}
    </>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(0);
  const project = projects[shown];

  // The portrait shifts gently with the mouse, and the lime lettering stays locked to it.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const el = ref.current!;
    let frame = 0, target = 0, now = 0;
    const step = () => {
      now += (target - now) * 0.08;
      el.style.setProperty("--px", `${now.toFixed(2)}px`);
      frame = Math.abs(target - now) > 0.05 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      target = (e.clientX / innerWidth - 0.5) * -44;
      frame ||= requestAnimationFrame(step);
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setShown((n) => (n + 1) % projects.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={ref} className="hero relative overflow-hidden" style={{ "--cutout": `url("${cutout}")` } as CSSProperties}>
      <div aria-hidden="true" className="hero-lines absolute inset-0" />
      <div aria-hidden="true" className="hero-glow absolute inset-0" />
      <span aria-hidden="true" className="hero-slash left-[24%] top-[-14%] h-[92%] w-[13vw] min-w-20" />
      <span aria-hidden="true" className="hero-slash left-[60%] top-[6%] h-[92%] w-[13vw] min-w-20" style={{ animationDelay: "120ms" }} />

      <p className="hero-name"><Name /></p>
      <img src={cutout} alt="Soban Saeed, UI/UX designer" width={960} height={1240} {...{ fetchpriority: "high" }} className="hero-portrait sharpen" />
      <div aria-hidden="true" className="hero-name-front pointer-events-none absolute inset-0">
        <div className="hero-name"><Name /></div>
      </div>

      <div className="absolute left-5 top-24 right-5 lg:right-auto lg:left-10 lg:top-[27%] lg:max-w-[17rem] xl:max-w-[21rem]">
        <h1 className="sharpen max-w-[13em] text-white text-[1.6rem] sm:text-[2.6rem] lg:text-[1.6rem] font-bold uppercase leading-[1.04] tracking-[-0.045em] xl:text-[2rem]" style={{ animationDelay: "500ms" }}>
          UI/UX design for SaaS, mobile apps and websites
        </h1>
        <p className="sharpen mt-5 hidden max-w-[17rem] font-medium leading-relaxed text-[#c4c4c4] lg:block" style={{ animationDelay: "620ms" }}>
          I help startups and agencies turn complex workflows into clear interfaces.
        </p>
      </div>

      <div className="absolute z-10 right-10 top-[21%] hidden w-[clamp(9rem,min(17vw,26svh),17rem)] flex-col gap-3 lg:flex">
        <a href={project.link} target="_blank" rel="noopener noreferrer" data-cursor="Open on Behance" className="sharpen block rotate-3 bg-white p-2.5 transition-transform duration-500 hover:rotate-0" style={{ animationDelay: "700ms" }}>
          <div className="relative aspect-[5/6] overflow-hidden bg-ink">
            {projects.map((p, i) => (
              <img key={p.slug} src={p.crop ?? p.image} alt="" loading={i ? "lazy" : "eager"} className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${i === shown ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>
          <span className="mt-2.5 flex justify-between gap-2 text-[0.85rem] font-bold text-ink">
            {project.name}
            <span className="font-medium text-[#555]">Behance</span>
          </span>
          <span className="sr-only">Opens in a new tab</span>
        </a>
      </div>

      <Link to="/contact" className="group sharpen absolute z-10 left-5 top-[12.75rem] sm:top-[17rem] flex items-center gap-3 bg-[#1c1c1c] p-1.5 text-white lg:left-auto lg:right-10 lg:top-auto lg:bottom-[calc(var(--name)*0.9+1.5rem)] lg:gap-4 lg:p-2" style={{ animationDelay: "800ms" }}>
        <span className="hidden h-14 w-14 overflow-hidden bg-[#3a4720] lg:block">
          <img src={cutout} alt="" className="w-[150%] max-w-none -translate-x-[18%]" />
        </span>
        <span className="pl-2 text-[0.9rem] font-bold leading-tight lg:pl-0 lg:pr-6">
          Let’s talk
          <span className="mt-1 hidden font-medium text-soft lg:block">Open for new projects</span>
        </span>
        <ArrowTile className="h-9 w-9 self-end bg-brand text-ink" />
      </Link>
    </section>
  );
}
