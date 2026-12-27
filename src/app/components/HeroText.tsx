import { useEffect, useRef, useState } from "react";
import { isTouch } from "./site/motion";

const STRANDS = 22, POINTS = 150;
const ease = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Tangled strands that pull straight: complex in, simple out. */
function Strands({ simple }: { simple: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const goal = useRef(0);
  goal.current = simple ? 1 : 0;

  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    // Phones set to "Reduce Motion" get the same lines at a calmer pace.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches, pace = calm ? 0.55 : 1, touch = isTouch();
    let w = 0, h = 0, rest = 0, frame = 0, on = true, tidy = 0, time = 0, last = 0;
    const mouse = { x: -999, y: -999, pull: 0 };
    let finger = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = ctx.lineJoin = "round";
      const unit = Math.min(w, h * 1.6);
      for (let s = 0; s < STRANDS; s++) {
        const k = s / (STRANDS - 1) - 0.5, white = s % 7 === 3;
        ctx.beginPath();
        for (let p = 0; p <= POINTS; p++) {
          const u = p / POINTS;
          // Each strand lets go a little later than the one before it.
          const straight = ease(0, 1, tidy * 1.9 - (1 - u) * 0.55 - (s % 5) * 0.07);
          const loose = 1 - straight;
          const a = u * 9 + s * 0.42 + time * 0.32, b = u * 15 - s * 0.7 - time * 0.24;
          let x = (u * 1.16 - 0.08) * w + loose * unit * (0.13 * Math.sin(b * 0.9) + 0.08 * Math.cos(a * 1.7));
          const knot = h * (0.42 + 0.23 * Math.sin(a) * Math.cos(b * 0.45) + 0.13 * Math.sin(b + k * 2.4));
          const line = rest + k * h * 0.06 + Math.sin(u * 7 + time * 0.9 + s * 0.18) * h * 0.004;
          let y = knot * loose + line * straight;
          const dx = x - mouse.x, dy = y - mouse.y, near = Math.exp(-(dx * dx + dy * dy) / 16000) * mouse.pull;
          x += dx * near * 0.7;
          y += dy * near * 0.7;
          p ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.lineWidth = white ? 1.4 : 1.2 + (s % 4) * 0.55;
        ctx.strokeStyle = white ? "rgba(255,255,255,.5)" : `rgba(200,240,78,${0.24 + (s % 4) * 0.19})`;
        ctx.stroke();
      }
    };
    const step = (now: number) => {
      const gap = Math.min(0.05, (now - last) / 1000) * pace;
      last = now;
      place();
      time += gap;
      tidy += (goal.current - tidy) * Math.min(1, gap * 1.7);
      if (touch) { mouse.pull += (finger - mouse.pull) * 0.09; finger *= 0.97; }
      else mouse.pull *= 0.985;
      draw();
      frame = on ? requestAnimationFrame(step) : 0;
    };
    // On phones the straight lines rest halfway between the headline and the text below it.
    // Checked on every frame: both can still move after the first measurement, while the page settles.
    const place = () => {
      const [r, head, foot] = [...canvas.parentElement!.children].map((e) => e.getBoundingClientRect());
      rest = w < 700 ? (head.bottom + foot.top) / 2 - r.top : h * 0.785;
    };
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
      w = r.width; h = r.height;
      place();
      canvas.width = w * d; canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      draw();
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.pull = 1;
    };
    // A finger bends the lines too, also while it scrolls the page.
    const drag = (e: TouchEvent) => {
      const r = canvas.getBoundingClientRect(), t = e.touches[0];
      mouse.x = t.clientX - r.left; mouse.y = t.clientY - r.top; finger = 1;
    };
    const resized = new ResizeObserver(size);
    resized.observe(canvas);
    const seen = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    });
    seen.observe(canvas);
    const box = canvas.parentElement!;
    if (touch) { box.addEventListener("touchstart", drag, { passive: true }); box.addEventListener("touchmove", drag, { passive: true }); }
    else if (!calm) box.addEventListener("pointermove", move, { passive: true });
    return () => {
      on = false;
      cancelAnimationFrame(frame);
      resized.disconnect();
      seen.disconnect();
      box.removeEventListener("pointermove", move);
      box.removeEventListener("touchstart", drag);
      box.removeEventListener("touchmove", drag);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="strands" />;
}

/** Text-only hero. The switch in the headline untangles the lines behind it. */
export function HeroText() {
  const [simple, setSimple] = useState(false);
  const mine = useRef(false);
  useEffect(() => {
    let id = 0;
    const flip = (next: boolean) => { if (mine.current) return; setSimple(next); id = window.setTimeout(() => flip(!next), next ? 6500 : 3800); };
    id = window.setTimeout(() => flip(true), 2200);
    return () => clearTimeout(id);
  }, []);
  return (
    <section className={`hero-text ${simple ? "is-simple" : ""}`}>
      <Strands simple={simple} />
      <div className="hero-text-in">
        <h1>
          <span className="lift"><span>UI/UX design</span></span>{" "}
          <span className="lift"><span style={{ animationDelay: "110ms" }}>that feels</span></span>{" "}
          <span className="lift is-last"><span style={{ animationDelay: "220ms" }}>simple</span></span>
        </h1>
        <button type="button" role="switch" aria-checked={simple} aria-label="Untangle the lines" onClick={() => { mine.current = true; setSimple(!simple); }} className="untangle sharpen" style={{ animationDelay: "600ms" }}>
          <i><i className="slash" /><i className="slash" /></i>
        </button>
      </div>
      <div className="hero-text-foot sharpen" style={{ animationDelay: "800ms" }}>
        <p className="hero-text-intro">I’m Soban Saeed. I design SaaS products, mobile apps and websites, turning complex workflows into clear interfaces.</p>
        <p><strong>4+ years</strong>designing SaaS, apps and websites</p>
        <p><strong>24 hours</strong>is the longest you’ll wait for a reply</p>
      </div>
    </section>
  );
}
