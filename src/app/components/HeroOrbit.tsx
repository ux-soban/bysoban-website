import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const Bars = ({ of }: { of: number[] }) => <span className="orbit-bars">{of.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</span>;
const Titled = ({ name, note }: { name: string; note: string }) => (
  <>
    <span className="orbit-icon"><i className="slash" /></span>
    <span><strong>{name}</strong><small>{note}</small></span>
  </>
);

const upper: [string, ReactNode][] = [
  ["dark", <Titled name="SaaS" note="Complex made clear" />],
  ["lime", <Bars of={[40, 62, 50, 82, 100, 66]} />],
  ["dark", <Titled name="Mobile" note="Clear from first tap" />],
  ["white", <span className="orbit-type">Aa</span>],
  ["dark", <Titled name="Websites" note="Easy to act on" />],
  ["slate", <Bars of={[70, 45, 88, 60, 100, 52]} />],
];

const lower: [string, ReactNode][] = [
  ["slate", <><strong>Prototype</strong><span className="orbit-switch"><i /></span></>],
  ["dark", <span className="orbit-dots"><i /><i /><i /></span>],
  ["lime", <strong>Design system</strong>],
  ["dark", <><strong>Radius</strong><span className="orbit-slider"><i /></span></>],
  ["white", <strong>Wireframe</strong>],
];

/** One row of panels bent around the ring: each panel is cut into strips, and every strip shows its own slice. */
function Row({ panels, strips, inside, className }: { panels: [string, ReactNode][]; strips: number; inside: boolean; className: string }) {
  const arc = 38, step = arc / strips, width = 2 * 15 * Math.tan((step * Math.PI) / 360);
  return (
    <div className={`orbit-row ${className}`}>
      {panels.flatMap(([tone, content], p) =>
        Array.from({ length: strips }, (_, s) => {
          const turn = (p * 360) / panels.length + (s - (strips - 1) / 2) * step;
          const slice = inside ? strips - 1 - s : s;
          return (
            <div key={`${p}-${s}`} className="orbit-strip" style={{ width: `${width + 0.12}em`, marginLeft: `${-width / 2}em`, transform: `rotateY(${turn}deg) translateZ(15em)${inside ? " rotateY(180deg)" : ""}` }}>
              <div className={`orbit-panel is-${tone}`} style={{ width: `${width * strips}em`, left: `${-slice * width}em` }}>{content}</div>
            </div>
          );
        }),
      )}
    </div>
  );
}

/** Half of the ring: "back" sits behind the portrait, "front" in front of it. Decorative, so it is added in the browser only. */
export function Orbit({ side }: { side: "front" | "back" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const inside = side === "back";

  useEffect(() => {
    setReady(true);
    const el = ref.current!;
    const seen = new IntersectionObserver(([e]) => el.style.setProperty("--spin", e.isIntersecting ? "running" : "paused"));
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`orbit orbit-${side}`} style={{ "--spin": "running" } as CSSProperties}>
      {ready && (
        <div className="orbit-tilt">
          <Row panels={upper} strips={inside ? 3 : 5} inside={inside} className="is-upper" />
          <Row panels={lower} strips={inside ? 3 : 5} inside={inside} className="is-lower" />
        </div>
      )}
    </div>
  );
}
