import { useEffect, useRef, useState, type PointerEvent as Press, type ReactNode } from "react";
import cutout from "../../images/soban-about.webp";
import { isStill, isTouch, Reveal } from "./site/motion";
import { Button, Container, SectionHead } from "./site/ui";

/** One object on the canvas. Pick it up with the mouse to move it, like in a design tool. */
function Piece({ className, tag, delay = 0, children }: { className: string; tag: string; delay?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const at = useRef({ x: 0, y: 0 });

  const grab = (e: Press<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button || !window.matchMedia("(min-width: 1024px)").matches) return;
    if ((e.target as Element).closest("a")) return;
    const el = ref.current!, from = { x: e.clientX - at.current.x, y: e.clientY - at.current.y };
    const box = el.getBoundingClientRect(), room = el.closest(".canvas-area")!.getBoundingClientRect();
    const home = { x: box.left - at.current.x, y: box.top - at.current.y };
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    el.classList.add("held");
    const move = (m: PointerEvent) => {
      at.current.x = Math.min(room.right - box.width - home.x, Math.max(room.left - home.x, m.clientX - from.x));
      at.current.y = Math.min(room.bottom - box.height - home.y, Math.max(room.top - home.y, m.clientY - from.y));
      el.style.translate = `${at.current.x}px ${at.current.y}px`;
    };
    const drop = () => {
      el.removeEventListener("pointermove", move);
      el.classList.remove("held");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("lostpointercapture", drop, { once: true });
  };

  return (
    <div ref={ref} onPointerDown={grab} className={`piece ${className}`}>
      <Reveal delay={delay} className="h-full">
        <span aria-hidden="true" className="piece-tag">{tag}</span>
        <span aria-hidden="true" className="piece-edge"><i /><i /><i /><i /></span>
        {children}
      </Reveal>
    </div>
  );
}

/** Types "impress", selects it, and replaces it with "solve". Ends on "solve". */
function Rewrite() {
  const [word, setWord] = useState("solve");
  const [picked, setPicked] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (isStill()) return;
    let timer = 0, live = false;
    const wait = (ms: number) => new Promise<void>((r) => (timer = window.setTimeout(r, ms)));
    const type = async (text: string) => {
      for (let i = 1; i <= text.length; i++) { setWord(text.slice(0, i)); await wait(75); }
    };
    const swap = async (text: string) => {
      setPicked(true); await wait(700);
      setPicked(false); setWord(""); await wait(220);
      await type(text);
    };
    const run = async () => {
      await wait(1200);
      for (;;) { await swap("impress"); await wait(1100); await swap("solve"); await wait(4200); }
    };
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting && !live) { live = true; run(); } }, { threshold: 0.6 });
    seen.observe(ref.current!);
    return () => { seen.disconnect(); clearTimeout(timer); };
  }, []);
  return (
    <>
      <span className="sr-only">solve, not to impress.</span>
      <span ref={ref} aria-hidden="true" className="whitespace-nowrap"><span className={picked ? "is-picked" : ""}>{word}</span><i className="caret" /></span>
    </>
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

const Pointer = ({ name, className }: { name: string; className: string }) => (
  <span aria-hidden="true" className={`canvas-cursor ${className}`}>
    <svg width="20" height="22" viewBox="0 0 20 22"><path d="M2 2l5.4 17 3.3-7.2L18 9z" fill="currentColor" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    <b>{name}</b>
  </span>
);

const skills = ["User research", "Wireframing", "Prototyping", "Usability testing", "Design systems", "Figma"];
const flow = ["Research", "Wireframe", "Prototype", "Test"];

/** About section drawn as a design file: every fact is an object on the canvas. */
export function AboutCanvas({ photo = false, link = true, head = true }: { photo?: boolean; link?: boolean; head?: boolean }) {
  const area = useRef<HTMLDivElement>(null);
  // Touch screens: the piece in the middle of the screen gets selected, and Soban's cursor travels to it.
  useEffect(() => {
    if (!isTouch()) return;
    const box = area.current!;
    const seen = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
      const el = target as HTMLElement;
      el.classList.toggle("lit", isIntersecting);
      if (!isIntersecting) return;
      box.style.setProperty("--x", `${el.offsetLeft + el.offsetWidth - 74}px`);
      box.style.setProperty("--y", `${Math.min(el.offsetTop + el.offsetHeight - 5, box.offsetHeight - 42)}px`);
    }), { rootMargin: "-50% 0px -50% 0px" });
    box.querySelectorAll(".piece").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  return (
    <section className={`sec ${head ? "" : "sec-join"}`}>
      <Container>
        {head ? <SectionHead label="About" text="Me, laid out" muted="like a design file" /> : <h2 className="sr-only">About Soban at a glance</h2>}
        <div className={`canvas ${head ? "mt-14 md:mt-20" : ""} ${photo ? "has-photo" : ""}`}>
          <div className="canvas-bar">
            <span aria-hidden="true" className="flex gap-1 text-[1.05rem] text-brand"><i className="slash" /><i className="slash" /></span>
            <span className="font-semibold text-white">Soban Saeed</span>
            <span className="ml-auto hidden text-soft lg:block">Go on, move things around</span>
          </div>

          <div ref={area} className="canvas-area">
            <Piece className="is-belief" tag="Belief">
              <p className="title">I design<br />{" "}to <Rewrite /></p>
            </Piece>

            {photo && (
              <Piece className="is-photo" tag="Soban" delay={120}>
                <img src={cutout} alt="Soban Saeed, UI/UX designer based in Pakistan" width={960} height={1559} loading="lazy" decoding="async" draggable={false} />
              </Piece>
            )}

            <Piece className="is-years" tag="Experience" delay={160}>
              <p className="title">4+</p>
              <p>years designing SaaS platforms, mobile apps and websites</p>
            </Piece>

            <Piece className="is-skills" tag="Skills" delay={220}>
              <ul>{skills.map((s) => <li key={s}><i aria-hidden="true" className="slash" />{s}</li>)}</ul>
            </Piece>

            <Piece className="is-flow" tag="How a project moves" delay={280}>
              <ol>{flow.map((f) => <li key={f}>{f}</li>)}</ol>
            </Piece>

            <Piece className="is-reply" tag="Comment" delay={340}>
              <p className="text-[0.88em] opacity-70">When will I hear back?</p>
              <p className="mt-1 text-[1.2em] font-bold leading-tight tracking-[-0.03em]">Within 24 hours.</p>
            </Piece>

            <Piece className="is-place" tag="Location" delay={400}>
              <p className="title"><Clock /></p>
              <p>my time in Pakistan, working with founders, startups and agencies worldwide</p>
            </Piece>

            <Pointer name="Soban" className="is-soban" />
            <Pointer name="You" className="is-you" />
          </div>
        </div>
        {link && <div className="mt-10 flex justify-center"><Button to="/about" look="quiet">More about me</Button></div>}
      </Container>
    </section>
  );
}
