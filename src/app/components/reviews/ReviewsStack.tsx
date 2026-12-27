import { useEffect, useRef, type CSSProperties } from "react";
import { reviews } from "../../../content/reviews";
import { Container, SectionHead } from "../site/ui";
import { By, QuoteMark, Words } from "./shared";

const looks = ["is-lime", "is-white", "is-olive", "is-lime", "is-white"];

/** Big cards that pin to the top and pile up while the page scrolls. */
export function ReviewsStack() {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...list.current!.children] as HTMLElement[];
    let frame = 0;
    const update = () => {
      frame = 0;
      items.forEach((item, i) => {
        const next = items[i + 1];
        if (!next) return;
        const top = parseFloat(getComputedStyle(item).top) || 0;
        const covered = 1 - (next.getBoundingClientRect().top - top) / item.offsetHeight;
        item.style.setProperty("--covered", Math.min(1, Math.max(0, covered)).toFixed(3));
      });
    };
    const queue = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", queue); removeEventListener("resize", queue); };
  }, []);

  return (
    <section id="reviews" className="bg-ink py-24 md:py-36">
      <Container>
        <SectionHead label="Client reviews" text="Easy to work with," muted="clients say" />
        <ul ref={list} className="stack">
          {reviews.slice(0, looks.length).map((r, i) => (
            <li key={r.name} style={{ "--i": i } as CSSProperties}>
              <figure className={`stack-card ${looks[i]}`}>
                <QuoteMark />
                <blockquote><p className="stack-quote"><Words review={r} /></p></blockquote>
                <figcaption><By review={r} /><p>{r.more}</p></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
