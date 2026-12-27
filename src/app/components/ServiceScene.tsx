import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { isStill, isTouch } from "./site/motion";

/*
 * One moving illustration per service, acting out the headline next to it.
 * Everything is sized in em of the stage, so a scene looks the same at any width.
 */

/** Steps through a scene while it is on screen. The built page and still computers show the last step. */
function useSteps(ref: RefObject<HTMLElement | null>, times: number[]) {
  const end = times.length - 1;
  const [step, setStep] = useState(end);
  const held = useRef(false);
  useEffect(() => {
    if (isStill()) return;
    let timer = 0;
    const go = (n: number) => {
      if (held.current) return;
      setStep(n);
      timer = window.setTimeout(() => go(n === end ? 0 : n + 1), times[n]);
    };
    const seen = new IntersectionObserver(([e]) => { clearTimeout(timer); if (e.isIntersecting) go(0); }, { threshold: 0.25 });
    seen.observe(ref.current!);
    return () => { seen.disconnect(); clearTimeout(timer); };
  }, []);
  /** Stops the loop and shows the given step. */
  const hold = (n: number) => { held.current = true; setStep(n); };
  return [step, hold] as const;
}

/** Room for a scene. Loose parts lean towards the mouse, or drift a little while a phone scrolls. */
function Stage({ name, box, children }: { name: string; box: RefObject<HTMLDivElement | null>; children: ReactNode }) {
  useEffect(() => {
    const el = box.current!;
    if (isStill() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const put = (x: number, y: number) => { el.style.setProperty("--mx", x.toFixed(3)); el.style.setProperty("--my", y.toFixed(3)); };
    const scroll = () => { const r = el.getBoundingClientRect(); put(0, Math.max(-1, Math.min(1, (r.top + r.height / 2) / innerHeight * 2 - 1))); };
    const move = (e: PointerEvent) => put((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    if (isTouch()) addEventListener("scroll", scroll, { passive: true });
    else addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("scroll", scroll); removeEventListener("pointermove", move); };
  }, []);
  return (
    <div className="scene">
      <div ref={box} className={`stage ${name}`}>
        <span aria-hidden="true" className="stage-bars"><i /><i /></span>
        {children}
      </div>
    </div>
  );
}

const Check = () => <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5l3.4 3.4L13 5" stroke="currentColor" strokeWidth="2.4" /></svg>;
const Arrow = () => <svg viewBox="0 0 20 22" aria-hidden="true"><path d="M2 2l5.4 17 3.3-7.2L18 9z" fill="#080808" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>;
const at = (v: Record<string, string | number>) => v as CSSProperties;

/* ---------- Web app: a cluttered dashboard that sorts itself out ---------- */
const week = [46, 72, 58, 94, 66, 38, 52];
const tasks = ["Invite your team", "Connect your data", "Set up billing"];

function SaasScene() {
  const box = useRef<HTMLDivElement>(null);
  const [step, hold] = useSteps(box, [1900, 5200]);
  const tidy = step === 1;
  return (
    <Stage name={`saas ${tidy ? "is-tidy" : ""}`} box={box}>
      <div aria-hidden="true">
        <div className="tile t-line" style={at({ "--dx": "3.4em", "--dy": "4.6em", "--r": "-9deg" })}>
          <p>Active users</p><strong>2,480</strong>
          <svg viewBox="0 0 200 70" preserveAspectRatio="none">
            <path className="area" d="M0 58C24 54 34 34 58 38S92 56 116 40S152 8 200 10V70H0Z" />
            <path className="line" d="M0 58C24 54 34 34 58 38S92 56 116 40S152 8 200 10" />
          </svg>
        </div>
        <div className="tile t-ring" style={at({ "--dx": "-4.6em", "--dy": "9.5em", "--r": "13deg" })}>
          <p>Setup</p>
          <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" /><circle className="arc" pathLength={1} cx="50" cy="50" r="38" /></svg>
          <strong>{tidy ? "100%" : "35%"}</strong>
        </div>
        <div className="tile t-bars" style={at({ "--dx": "5.6em", "--dy": "-5.4em", "--r": "8deg" })}>
          <p>This week</p>
          <div>{week.map((h, i) => <i key={i} style={at({ "--h": `${h}%`, "--n": i })} />)}</div>
        </div>
        <div className="tile t-tasks" style={at({ "--dx": "-4.4em", "--dy": "-3.2em", "--r": "-6deg" })}>
          <p>First steps</p>
          <ul>{tasks.map((t, i) => <li key={t} style={at({ "--n": i })}><i><Check /></i>{t}</li>)}</ul>
        </div>
      </div>
      <button type="button" role="switch" aria-checked={tidy} aria-label="Tidy up the dashboard" onClick={() => hold(tidy ? 0 : 1)} className="sorter">
        <span className={tidy ? "" : "on"}>Complex</span>
        <i><i /></i>
        <span className={tidy ? "on" : ""}>Simple</span>
      </button>
    </Stage>
  );
}

/* ---------- Mobile app: one order, start to finish ---------- */
const Lamp = () => <svg viewBox="0 0 60 60" fill="none"><path d="M14 27L30 9l16 18z" fill="currentColor" /><path d="M30 27v21M19 50h22" stroke="currentColor" strokeWidth="4" /></svg>;
const Mug = () => <svg viewBox="0 0 60 60" fill="none"><path d="M13 18h26v28H13z" fill="currentColor" /><path d="M39 24h8v14h-8" stroke="currentColor" strokeWidth="4" /></svg>;
const Chair = () => <svg viewBox="0 0 60 60" fill="none"><path d="M17 9h26v20H17zM13 32h34v7H13z" fill="currentColor" /><path d="M18 39v13M42 39v13" stroke="currentColor" strokeWidth="4" /></svg>;
const Vase = () => <svg viewBox="0 0 60 60" fill="none"><path d="M22 27h16l6 25H16z" fill="currentColor" /><path d="M30 27V9M30 19l9-8M30 23l-9-8" stroke="currentColor" strokeWidth="4" /></svg>;
const goods = [{ name: "Lamp", price: "$48", art: <Lamp /> }, { name: "Mug", price: "$14", art: <Mug /> }, { name: "Chair", price: "$120", art: <Chair /> }, { name: "Vase", price: "$32", art: <Vase /> }];
const flow = ["Browse", "Choose", "Pay", "Done"];

function AppScene() {
  const box = useRef<HTMLDivElement>(null);
  const [step] = useSteps(box, [2300, 2300, 2500, 3400]);
  return (
    <Stage name={`app at-${step}`} box={box}>
      <div aria-hidden="true">
        <div className="handset">
          <div className="screens">
            <div className="screen s-home">
              <b>Find something good</b>
              <div className="goods">{goods.map((g) => <div key={g.name}><span>{g.art}</span><p>{g.name}<em>{g.price}</em></p></div>)}</div>
              <div className="tabs"><i /><i /><i /><i /></div>
              <i className="tap" />
            </div>
            <div className="screen s-item">
              <span className="art"><Lamp /></span>
              <b>Desk lamp</b><p>$48</p>
              <span className="cta">Add to bag</span>
              <i className="tap" />
            </div>
            <div className="screen s-pay">
              <b>Your order</b>
              <dl><dt>Desk lamp</dt><dd>$48</dd><dt>Delivery</dt><dd>Free</dd><dt>Total</dt><dd>$48</dd></dl>
              <span className="slide"><i><OutIcon /></i>Slide to pay</span>
            </div>
            <div className="screen s-done"><span><Check /></span><b>Order placed</b><p>Arrives Friday</p></div>
          </div>
          <i className="notch" />
        </div>
        <ol className="drift d-flow">{flow.map((f, i) => <li key={f} className={i === step ? "on" : i < step ? "past" : ""}><i>{i < step ? <Check /> : i + 1}</i>{f}</li>)}</ol>
        <div className="drift d-taps"><p>Taps so far</p><strong key={step}>{step}</strong></div>
        <div className="drift d-like"><svg viewBox="0 0 24 24"><path d="M12 20.5L3.6 12a5.2 5.2 0 017.4-7.3l1 1 1-1a5.2 5.2 0 017.4 7.3z" fill="currentColor" /></svg></div>
        <div className="drift d-note"><i><Lamp /></i><p><b>It’s on the way</b>Your lamp ships today</p></div>
      </div>
    </Stage>
  );
}
const OutIcon = () => <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h9M8.5 4L12.5 8l-4 4" stroke="currentColor" strokeWidth="2" /></svg>;

/* ---------- Website: wireframe, finished page, click, inquiries ---------- */
const asks = [["Booking request", "Tuesday, 10:30"], ["Question about prices", "Wants a call back"], ["New patient", "Sent from a phone"]];

/** The same small page twice: once as a wireframe, once designed. */
function MiniPage({ plain = false }: { plain?: boolean }) {
  return (
    <div className={`page ${plain ? "is-plain" : ""}`}>
      <div className="page-nav"><i className="mark" /><span /><span /><span /></div>
      <div className="page-text"><b>Feel well again.</b><p>Gentle care, close to home.</p><span className="cta">Book a visit</span></div>
      <div className="page-art"><i /><i /><i /></div>
      <div className="page-row"><i /><i /><i /></div>
    </div>
  );
}

function SiteScene() {
  const box = useRef<HTMLDivElement>(null);
  const [step] = useSteps(box, [1500, 1900, 1100, 4600]);
  return (
    <Stage name={`web at-${step}`} box={box}>
      <div aria-hidden="true">
        <div className="window">
          <div className="window-bar"><i /><i /><i /><span>yourbusiness.com</span></div>
          <div className="window-view"><MiniPage plain /><div className="finish"><MiniPage /></div></div>
          <span className="pointer"><Arrow /></span>
        </div>
        <div className="drift d-phone"><div><MiniPage plain /><div className="finish"><MiniPage /></div></div></div>
        <ul className="asks">{asks.map(([a, b], i) => <li key={a} style={at({ "--n": i })}><i><i className="slash" /><i className="slash" /></i><p><b>{a}</b>{b}</p></li>)}</ul>
        <div className="drift d-stage">{["Wireframe", "Design", "Click", "Inquiry"][step]}</div>
      </div>
    </Stage>
  );
}

const scenes: Record<string, () => ReactNode> = { "saas-design": SaasScene, "mobile-app-design": AppScene, "website-design": SiteScene };

export function ServiceScene({ slug }: { slug: string }) {
  const Scene = scenes[slug];
  return Scene ? <Scene /> : null;
}
