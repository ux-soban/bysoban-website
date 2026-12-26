import { useEffect, useRef, type CSSProperties } from "react";
import cutout from "../../images/soban-cutout.webp";
import { HeroKit } from "./HeroKit";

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

      <HeroKit />
    </section>
  );
}
