import { useEffect, useRef, useState } from "react";
import { reviews } from "../../../content/reviews";
import { Container, Label } from "../site/ui";
import { By, QuoteMark, Words } from "./shared";

/** One oversized quote at a time. It moves on by itself until a visitor picks a client. */
export function ReviewsSpotlight() {
  const box = useRef<HTMLElement>(null);
  const names = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const [picked, setPicked] = useState(false);
  const [still, setStill] = useState(false);
  const running = seen && !held && !picked && !still;

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, []);

  // On phones the names are a row: keep the current one in sight without moving the page.
  useEffect(() => {
    const row = names.current!, b = row.children[on] as HTMLElement;
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - row.offsetLeft - 20, behavior: "smooth" });
  }, [on]);

  return (
    <section ref={box} id="reviews" className="bg-ink py-24 md:py-36">
      <Container className="spotlight">
        <h2><Label>What clients say</Label></h2>
        <div className="spotlight-stage" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)}>
          <QuoteMark key={on} className="is-swinging" />
          <div className="spotlight-quotes">
            {reviews.map((r, i) => (
              <figure key={r.name} aria-hidden={i !== on} className={i === on ? "is-on" : ""}>
                <blockquote><p className="spotlight-quote"><Words review={r} /></p><p className="spotlight-more">{r.more}</p></blockquote>
                <figcaption><By review={r} /></figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div ref={names} role="group" aria-label="Choose a client" className="spotlight-names">
          {reviews.map((r, i) => (
            <button key={r.name} type="button" aria-pressed={i === on} onClick={() => { setPicked(true); setOn(i); }}>
              {r.name}
              <i aria-hidden="true" className={i === on ? `is-on ${picked || still ? "is-full" : ""}` : ""} style={{ animationPlayState: running ? "running" : "paused" }} onAnimationEnd={() => setOn((on + 1) % reviews.length)} />
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
