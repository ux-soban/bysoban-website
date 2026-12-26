import portrait from "../../images/soban-orbit.webp";
import studio from "../../images/soban-studio.webp";
import { variant } from "../variant";
import { Orbit } from "./HeroOrbit";

export function HeroSection() {
  return (
    <section className={`hero ${variant() === "b" ? "is-studio" : ""} relative overflow-hidden bg-ink text-white`}>
      <div aria-hidden="true" className="hero-glow" />

      <div className="relative z-10 px-5 text-center">
        <h1 className="uppercase leading-[0.96] tracking-[-0.055em]">
          <span className="lift"><span>UI/UX design</span></span>{" "}
          <span className="lift font-normal text-brand"><span style={{ animationDelay: "110ms" }}>that feels simple</span></span>
        </h1>
        <p className="sharpen mx-auto mt-4 max-w-[34rem] text-[1.05rem] leading-relaxed text-[#c9c9c9]" style={{ animationDelay: "400ms" }}>
          I’m Soban Saeed. I design SaaS products, mobile apps and websites, turning complex workflows into clear interfaces.
        </p>
      </div>

      <Orbit side="back" />
      <img src={variant() === "b" ? studio : portrait} alt="Soban Saeed, UI/UX designer" width={960} height={1240} {...{ fetchpriority: "high" }} className="hero-portrait sharpen" />
      <Orbit side="front" />
      <div aria-hidden="true" className="hero-fade" />

      <div className="hero-card is-left sharpen" style={{ animationDelay: "700ms" }}>
        <svg aria-hidden="true" viewBox="0 0 200 120" fill="none"><path d="M2 0C4 70 80 112 198 116" stroke="currentColor" /></svg>
        <div>
          <span aria-hidden="true" className="flex gap-1 text-[1.5rem] text-brand"><i className="slash" /><i className="slash" /></span>
          <p className="mt-5 text-[1.15rem] font-semibold leading-tight">Turn complex into clear.</p>
          <p className="mt-2 text-[0.92rem] leading-snug text-soft">Workflows people pick up quickly.</p>
        </div>
      </div>

      <div className="hero-card is-right sharpen" style={{ animationDelay: "850ms" }}>
        <svg aria-hidden="true" viewBox="0 0 200 120" fill="none"><path d="M198 0C196 70 120 112 2 116" stroke="currentColor" /></svg>
        <div>
          <span aria-hidden="true" className="orbit-switch is-on text-[1.25rem]"><i /></span>
          <p className="mt-5 text-[1.15rem] font-semibold leading-tight">Try it before it’s built.</p>
          <p className="mt-2 text-[0.92rem] leading-snug text-soft">A clickable prototype in Figma.</p>
        </div>
      </div>

      <div aria-hidden="true" className="hero-badge sharpen" style={{ animationDelay: "1000ms" }}>
        <svg viewBox="0 0 120 120">
          <defs><path id="badge-ring" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0" /></defs>
          <text><textPath href="#badge-ring" textLength="292">OPEN FOR NEW PROJECTS • OPEN FOR NEW PROJECTS • </textPath></text>
        </svg>
        <span><i className="slash" /><i className="slash" /></span>
      </div>

      <p className="hero-note is-left sharpen" style={{ animationDelay: "1000ms" }}><strong>4+ years</strong>designing SaaS, apps and websites</p>
      <p className="hero-note is-right sharpen" style={{ animationDelay: "1000ms" }}><strong>24 hours</strong>is the longest you’ll wait for a reply</p>
    </section>
  );
}
