import { useEffect, useRef, useState } from "react";
import { fiverrRating, reviewColumns, type Review } from "../../content/reviews";
import { social } from "../../content/social";
import { ArrowTile, Container, SectionHead } from "./site/ui";

const fiverr = social.find((s) => s.name === "Fiverr")!.href;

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
    <span role="img" aria-label={`${score} out of 5 stars`} className="review-stars">
      <Row />
      <span style={{ width: filled }}><Row /></span>
    </span>
  );
}

function ReviewCard({ review, lit }: { review: Review; lit: boolean }) {
  return (
    <figure data-review={review.name} className={`review ${lit ? "is-lit" : ""}`}>
      <div className="flex items-start justify-between">
        <Stars score={review.score} />
        <span aria-hidden="true" className="review-initial">{review.name[0].toUpperCase()}</span>
      </div>
      <div className="mt-auto pt-12">
        <blockquote>“{review.text}”</blockquote>
        <figcaption>
          <span className="review-name">{review.name}</span>
          <i aria-hidden="true" className="slash" />
          <span>{review.country}</span>
        </figcaption>
      </div>
    </figure>
  );
}

/** Wall of client reviews. A lime highlight moves from card to card as the page (or, on phones, the row) scrolls. */
export function ReviewsSection() {
  const wall = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState("tomas_rada");
  const [hovered, setHovered] = useState("");

  useEffect(() => {
    const el = wall.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...el.querySelectorAll<HTMLElement>("[data-review]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      if (box.bottom < -200 || box.top > innerHeight + 200) return;
      const row = el.scrollWidth > el.clientWidth + 4;
      const t = Math.min(1, Math.max(0, (innerHeight - box.top) / (innerHeight + box.height)));
      if (!calm) el.style.setProperty("--slide", row ? "0" : (t - 0.5).toFixed(4));
      // On the wall the highlight snakes from side to side on its way down.
      const x = box.left + box.width / 2 + (row ? 0 : Math.sin(t * Math.PI * 4) * box.width * 0.33);
      const y = row ? box.top + box.height / 2 : innerHeight * 0.52;
      let best = Infinity;
      let name = "";
      for (const card of cards) {
        const r = card.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
        if (d < best) [best, name] = [d, card.dataset.review!];
      }
      setLit(name);
    };
    const queue = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    el.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      el.removeEventListener("scroll", queue);
    };
  }, []);

  return (
    <section id="reviews" className="overflow-hidden bg-ink py-24 md:py-36">
      <Container>
        <SectionHead label="Client reviews" text="Easy to work with," muted="clients say" />
        <div
          ref={wall}
          role="region"
          aria-label="Client reviews"
          tabIndex={0}
          className="review-wall"
          onPointerOver={(e) => e.pointerType === "mouse" && setHovered((e.target as Element).closest<HTMLElement>("[data-review]")?.dataset.review ?? "")}
          onPointerLeave={() => setHovered("")}
        >
          {reviewColumns.map((column, c) => (
            <div key={c} className="review-column">
              {c === 1 && (
                <a href={fiverr} target="_blank" rel="noopener noreferrer" className="review-score group">
                  <span className="flex items-start justify-between">
                    <strong>{fiverrRating.score}</strong>
                    <ArrowTile />
                  </span>
                  <span className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Stars score={fiverrRating.score} />
                    <span>{fiverrRating.count} reviews on Fiverr</span>
                  </span>
                </a>
              )}
              {column.map((r) => <ReviewCard key={r.name} review={r} lit={(hovered || lit) === r.name} />)}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
