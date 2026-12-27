import { useEffect, useRef, type CSSProperties } from "react";
import { reviews } from "../../../content/reviews";
import { By, QuoteMark, Words } from "./shared";

/** Where each card sits from left (0) to right (1), its tilt, and how much faster than the page it moves. */
const paths = [[0.06, -4, 0.1], [0.94, 3, 0.26], [0.4, -2, 0.16], [0.98, 4, 0.08], [0.02, 3, 0.28], [0.66, -3, 0.14], [0.18, 2, 0.24], [0.86, -3, 0.1]];
const looks = ["is-lime", "is-white", "is-dark", "is-lime", "is-white", "is-lime", "is-dark", "is-white"];
const title = ["Easy to", "work with,", "clients say"];

/** The headline stays put and lights up while the reviews float up over it. */
export function ReviewsFlyBy() {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = box.current!;
    const cards = [...el.querySelectorAll<HTMLElement>(".fly-card")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < -300 || r.top > innerHeight + 300) return;
      el.style.setProperty("--t", Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))).toFixed(4));
      cards.forEach((card, i) => {
        const p = (card.parentElement!.getBoundingClientRect().top + card.offsetHeight / 2) / innerHeight - 0.5;
        const c = Math.min(1, Math.max(-1, p));
        card.style.transform = `translateY(${(c * paths[i][2] * innerHeight).toFixed(1)}px) rotate(${(c * 2.2 * paths[i][1]).toFixed(2)}deg)`;
      });
    };
    const queue = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", queue); removeEventListener("resize", queue); };
  }, []);

  return (
    <section ref={box} id="reviews" className="fly bg-ink">
      <h2 className="fly-title title">
        {title.map((line, i) => <span key={line} style={{ "--i": i } as CSSProperties}>{line}{" "}</span>)}
      </h2>
      <ul className="fly-list">
        {reviews.map((r, i) => (
          <li key={r.name} style={{ "--x": paths[i][0] } as CSSProperties}>
            <figure className={`fly-card ${looks[i]}`}>
              <QuoteMark />
              <blockquote><p><Words review={r} /></p></blockquote>
              <figcaption><By review={r} /></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
