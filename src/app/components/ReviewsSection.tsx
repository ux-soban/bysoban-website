import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { fiverrRating, reviews } from "../../content/reviews";
import { social } from "../../content/social";
import { Container, SectionHead } from "./site/ui";

const total = reviews.length;
const wrap = (n: number) => ((n % total) + total) % total;
/** How many places a card is from the front, going the short way round. */
const placesAway = (i: number, pos: number) => wrap(i - pos + total / 2) - total / 2;
const place = (o: number) => ({ "--o": o.toFixed(4), "--far": Math.min(1, Math.abs(o)).toFixed(3), opacity: Math.max(0, Math.min(1, 3 - Math.abs(o))) }) as CSSProperties;
const fiverr = social.find((s) => s.name === "Fiverr")!.href;
const ticks = Array.from({ length: 27 }, (_, i) => i - 13);

const Row = () => (
  <span className="flex gap-1">
    {[1, 2, 3, 4, 5].map((n) => (
      <svg key={n} width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" className="flex-shrink-0">
        <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.1 1.2 6L10 14.9l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" fill="currentColor" />
      </svg>
    ))}
  </span>
);

/** Five stars, filled exactly as far as the score. */
function Stars({ score }: { score: number }) {
  // Each star is 16px wide with a 4px gap after it.
  const filled = Math.floor(score) * 20 + (score % 1) * 16;
  return (
    <span role="img" aria-label={`${score} out of 5 stars`} className="relative inline-flex text-[#4a4a4a]">
      <Row />
      <span className="absolute inset-y-0 left-0 overflow-hidden text-brand" style={{ width: filled }}><Row /></span>
    </span>
  );
}

const Arrow = ({ back = false }) => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={back ? "rotate-180" : ""}>
    <path d="M2.5 8h11M9 3.500L13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

/** Client reviews on the rim of a big dial. Turns by itself, by dragging, or with the buttons. */
export function ReviewsSection() {
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const motion = useRef({ pos: 0, target: 0, spread: 1, open: 1, frame: 0, last: 0 });
  const drag = useRef({ on: false, moved: false, x: 0, from: 0, speed: 0, at: 0 });
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(false);
  const front = wrap(active);

  const draw = useCallback(() => {
    const m = motion.current;
    cards.current.forEach((el, i) => {
      if (!el) return;
      const o = placesAway(i, m.pos);
      const s = place(o) as Record<string, string | number>;
      el.style.setProperty("--o", String(+s["--o"] * m.spread));
      el.style.setProperty("--far", String(s["--far"]));
      el.style.opacity = String(s.opacity);
      el.style.zIndex = String(10 - Math.round(Math.abs(o)));
    });
    stage.current?.style.setProperty("--turn", String((((m.pos * 6) % 1) + 1) % 1));
  }, []);

  const run = useCallback(() => {
    const m = motion.current;
    if (m.frame) return;
    m.last = performance.now();
    const step = (now: number) => {
      const k = 1 - Math.exp((-6.5 * Math.min(50, now - m.last)) / 1000);
      m.last = now;
      if (!drag.current.moved) m.pos += (m.target - m.pos) * k;
      m.spread += (m.open - m.spread) * k * 0.6;
      const done = !drag.current.moved && Math.abs(m.target - m.pos) < 0.0005 && Math.abs(m.open - m.spread) < 0.0005;
      if (done) [m.pos, m.spread] = [m.target, m.open];
      draw();
      m.frame = done ? 0 : requestAnimationFrame(step);
    };
    m.frame = requestAnimationFrame(step);
  }, [draw]);

  const go = useCallback((to: number) => {
    motion.current.target = to;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      motion.current.pos = to;
      draw();
    } else run();
    setActive(to);
  }, [draw, run]);

  // The cards fan out of one stack when the section first comes into view.
  useEffect(() => {
    const m = motion.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!calm) {
      m.spread = m.open = 0.12;
      draw();
    }
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting);
      if (e.isIntersecting && !calm) {
        m.open = 1;
        run();
      }
    }, { threshold: 0.35 });
    io.observe(stage.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
  }, [draw, run]);

  const down = (e: PointerEvent) => {
    if (e.button || (e.target as Element).closest("button")) return;
    drag.current = { on: true, moved: false, x: e.clientX, from: motion.current.pos, speed: 0, at: e.clientX };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.on) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < 7) return;
      d.moved = true;
      stage.current!.setPointerCapture(e.pointerId);
      stage.current!.classList.add("is-dragging");
      run();
    }
    d.speed = d.speed * 0.6 + (e.clientX - d.at) * 0.4;
    d.at = e.clientX;
    motion.current.pos = d.from - (e.clientX - d.x) / cards.current[0]!.offsetWidth;
  };
  const up = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    stage.current!.classList.remove("is-dragging");
    if (d.moved) {
      d.moved = false;
      go(Math.round(motion.current.pos - Math.max(-0.9, Math.min(0.9, d.speed / 22))));
      return;
    }
    const card = (e.target as Element).closest<HTMLElement>("[data-card]");
    if (card && e.type === "pointerup") go(motion.current.target + Math.round(placesAway(Number(card.dataset.card), motion.current.target)));
  };

  return (
    <section id="reviews" className="overflow-hidden bg-ink py-24 md:py-36">
      <Container>
        <SectionHead label="Client reviews" text="Easy to work with," muted="clients say">
          <a href={fiverr} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex flex-wrap items-center gap-x-4 gap-y-2 text-[1.05rem] text-soft">
            <strong className="text-[2rem] font-bold leading-none tracking-tight text-white">{fiverrRating.score}</strong>
            <Stars score={fiverrRating.score} />
            <span className="underline decoration-[#4a4a4a] underline-offset-4 transition-colors group-hover:text-white group-hover:decoration-brand">{fiverrRating.count} reviews on Fiverr</span>
          </a>
        </SectionHead>
      </Container>

      <div
        ref={stage}
        role="group"
        aria-roledescription="carousel"
        aria-label="Client reviews"
        data-cursor="Drag"
        className={`wheel ${seen && playing ? "is-playing" : ""}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <div aria-hidden="true" className="wheel-dial">
          {ticks.map((t) => <i key={t} style={{ "--t": t } as CSSProperties} />)}
        </div>
        <ul>
          {reviews.map((r, i) => {
            const [before, key, after] = r.text.split("**");
            return (
              <li key={r.name} ref={(el) => { cards.current[i] = el; }} data-card={i} className={`wheel-card ${i === front ? "is-front" : ""}`} style={place(placesAway(i, 0))}>
                <figure>
                  <div className="flex items-center justify-between">
                    <span aria-hidden="true" className="wheel-quote"><i className="slash" /><i className="slash" /></span>
                    <Stars score={r.score} />
                  </div>
                  <blockquote>{before}<mark>{key}</mark>{after}</blockquote>
                  <figcaption>
                    <span aria-hidden="true" className="wheel-initial">{r.name[0].toUpperCase()}</span>
                    <span>
                      <span className="block font-bold text-white">{r.name}</span>
                      <span className="block text-[0.92rem] text-soft">{r.country}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
        <div className="wheel-controls">
          <button type="button" aria-label="Previous review" onClick={() => go(motion.current.target - 1)}><Arrow back /></button>
          <button type="button" className="wheel-play" aria-label={playing ? "Pause the reviews" : "Play the reviews"} onClick={() => setPlaying(!playing)}>
            <span aria-hidden="true" className="wheel-count">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">{playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 .8L11 6l-9 5.200z" />}</svg>
              {String(front + 1).padStart(2, "0")} / {total}
            </span>
            <span aria-hidden="true" className="wheel-time"><i key={active} style={{ animationDuration: `${4000 + reviews[front].text.length * 24}ms` }} onAnimationEnd={() => go(motion.current.target + 1)} /></span>
          </button>
          <button type="button" aria-label="Next review" onClick={() => go(motion.current.target + 1)}><Arrow /></button>
        </div>
      </div>
    </section>
  );
}
