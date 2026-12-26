import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as Press, type ReactNode } from "react";
import cutout from "../../images/soban-about.webp";
import { Reveal } from "./site/motion";
import { Button } from "./site/ui";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One giant line of type that never stops moving. */
function Line({ text, className }: { text: string; className: string }) {
  return (
    <p className={`about-line ${className}`}>
      {[0, 1, 2, 3].map((n) => <span key={n}>{text}<i className="slash" /></span>)}
    </p>
  );
}

function Arrow({ d, head, className }: { d: string; head: string; className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 80" fill="none" className={`about-arrow ${className}`}>
      <path d={d} pathLength={1} /><path d={head} pathLength={1} />
    </svg>
  );
}

function Card({ className, depth, delay, children }: { className: string; depth: number; delay: number; children: ReactNode }) {
  return (
    <Reveal className={`about-card ${className}`} delay={delay}>
      <div className="about-tilt" style={{ "--depth": depth } as CSSProperties}>{children}</div>
    </Reveal>
  );
}

/** The time where Soban is. Filled in by the browser, so the built page never carries a stale time. */
function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const read = () => setTime(new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Karachi", hour: "numeric", minute: "2-digit" }).format(new Date()));
    read();
    const id = setInterval(read, 10000);
    return () => clearInterval(id);
  }, []);
  return <>{time || "Pakistan"}</>;
}

const tools = ["Figma", "Prototyping", "User research", "Wireframing", "Usability testing", "Design systems"];

/** A skill that can be picked up with the mouse and thrown. It slows down and bounces off the section's edges. */
function Chip({ name, index }: { name: string; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const at = useRef({ x: 0, y: 0, vx: 0, vy: 0, frame: 0 });
  useEffect(() => () => cancelAnimationFrame(at.current.frame), []);

  const grab = (e: Press<HTMLLIElement>) => {
    if (e.pointerType === "touch" || e.button) return;
    const el = ref.current!, p = at.current;
    const walls = el.closest("section")!;
    let last = { x: e.clientX, y: e.clientY };
    e.preventDefault();
    cancelAnimationFrame(p.frame);
    p.vx = p.vy = 0;
    el.setPointerCapture(e.pointerId);
    el.classList.add("held");

    const place = (dx: number, dy: number) => {
      const box = el.getBoundingClientRect(), room = walls.getBoundingClientRect();
      if ((dx < 0 && box.left + dx < room.left) || (dx > 0 && box.right + dx > room.right)) { p.vx *= -0.6; dx = 0; }
      if ((dy < 0 && box.top + dy < room.top) || (dy > 0 && box.bottom + dy > room.bottom)) { p.vy *= -0.6; dy = 0; }
      p.x += dx;
      p.y += dy;
      el.style.translate = `${p.x}px ${p.y}px`;
    };
    const move = (m: PointerEvent) => {
      p.vx = p.vx * 0.5 + (m.clientX - last.x) * 0.5;
      p.vy = p.vy * 0.5 + (m.clientY - last.y) * 0.5;
      place(m.clientX - last.x, m.clientY - last.y);
      last = { x: m.clientX, y: m.clientY };
    };
    const drop = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", drop);
      el.removeEventListener("pointercancel", drop);
      el.classList.remove("held");
      if (calm()) return;
      const glide = () => {
        p.vx *= 0.95;
        p.vy *= 0.95;
        place(p.vx, p.vy);
        if (Math.hypot(p.vx, p.vy) > 0.2) p.frame = requestAnimationFrame(glide);
      };
      glide();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", drop);
    el.addEventListener("pointercancel", drop);
  };

  return (
    <li ref={ref} onPointerDown={grab} className={`about-chip chip-${index + 1}`}>
      <span style={{ animationDelay: `${250 + index * 110}ms` }}>{name}</span>
    </li>
  );
}

/** About section: moving type behind and across the portrait, with notes pointing at it. */
export function AboutPoster({ link = true }: { link?: boolean }) {
  const ref = useRef<HTMLElement>(null);

  // Cards lean and shift with the mouse, each by its own depth.
  useEffect(() => {
    if (calm() || !window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const el = ref.current!;
    let frame = 0, tx = 0, ty = 0, x = 0, y = 0;
    const step = () => {
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.004 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      frame ||= requestAnimationFrame(step);
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="about" style={{ "--about-cutout": `url("${cutout}")` } as CSSProperties}>
      <h2 className="sr-only">About Soban Saeed</h2>
      <div className="about-stage">
        <div aria-hidden="true" className="about-glow" />
        <div aria-hidden="true">
          <Line text="UI/UX designer" className="is-top" />
          <Line text="Problem solver" className="is-low" />
        </div>
        <img src={cutout} alt="Soban Saeed, UI/UX designer based in Pakistan" width={960} height={1559} loading="lazy" decoding="async" className="about-photo" />
        <div aria-hidden="true" className="about-front"><Line text="Problem solver" className="is-low" /></div>
        <div aria-hidden="true" className="about-fade" />
      </div>

      <div className="about-notes">
        <Card className="is-years" depth={16} delay={0}>
          <p className="title about-big">4+</p>
          <p className="font-semibold leading-snug">Years designing SaaS platforms, mobile apps and websites</p>
          <Arrow className="to-right" d="M4 58C22 20 66 12 104 34" head="M84 36L106 35L99 14" />
        </Card>
        <Card className="is-reply" depth={-20} delay={120}>
          <p className="title about-mid text-white">24 hours</p>
          <p className="mt-2 leading-snug text-soft">The longest you’ll wait for a reply to your message.</p>
          <Arrow className="to-left" d="M116 20C92 64 48 70 14 44" head="M20 66L12 43L36 41" />
        </Card>
        <Card className="is-place" depth={22} delay={80}>
          <p className="title about-mid flex items-center gap-3 text-white"><span aria-hidden="true" className="about-live" /><Clock /></p>
          <p className="mt-2 leading-snug text-soft">My time in Pakistan, working with startups, agencies and founders around the world.</p>
        </Card>
        <Card className="is-belief" depth={-14} delay={200}>
          <p className="text-[1.25em] font-bold leading-tight tracking-[-0.03em]">I don’t design to impress. I design to solve.</p>
          {link && <div className="mt-4"><Button to="/about" look="quiet">More about me</Button></div>}
        </Card>
        <Reveal as="ul" className="about-chips">
          {tools.map((t, i) => <Chip key={t} name={t} index={i} />)}
        </Reveal>
      </div>
    </section>
  );
}
