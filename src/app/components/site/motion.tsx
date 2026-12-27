import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/*
 * Entrance effects. Content is always in the HTML; the hidden start state in
 * portfolio.css only applies when <html> has the "js" class (set in index.html).
 */
let observer: IntersectionObserver | undefined;

function watch(el: Element) {
  observer ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        observer!.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
  );
  observer.observe(el);
  return () => observer!.unobserve(el);
}

/** Fades and lifts its children into place when they scroll into view. */
export function Reveal({ children, as: Tag = "div", className = "", delay = 0 }: { children: ReactNode; as?: ElementType; className?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => watch(ref.current!), []);
  return (
    <Tag ref={ref} className={`rise ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

type TitleProps = {
  /** Part shown in white, then the part shown in the second color. */
  text: string;
  muted?: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  mutedClass?: string;
};

/** Uppercase headline whose words sharpen out of a blur. */
export function Title({ text, muted, as: Tag = "h2", className = "", mutedClass = "text-dim" }: TitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => watch(ref.current!), []);
  const words = [
    ...text.split(" ").map((w) => ({ w, c: "" })),
    ...(muted ? muted.split(" ").map((w) => ({ w, c: mutedClass })) : []),
  ];
  return (
    <Tag ref={ref} className={`title focus-in ${className}`}>
      {words.map(({ w, c }, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className={`word ${c}`} style={{ transitionDelay: `${i * 70}ms` }}>{w}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Calls back with how far the element has travelled through the viewport (0 to 1). */
function useTravel<T extends HTMLElement>(onMove: (el: T, t: number) => void) {
  const ref = useRef<T>(null);
  const cb = useRef(onMove);
  cb.current = onMove;
  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      cb.current(el, Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height))));
    };
    const queue = () => (frame ||= requestAnimationFrame(run));
    run();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);
  return ref;
}

/**
 * Touch screens have no hover, so scrolling does its job there: the box gets the class "lit" at the middle of the screen.
 * With "stay" it remains lit once it has been scrolled past.
 */
export function Lit({ children, className = "", stay = false }: { children: ReactNode; className?: string; stay?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const el = ref.current!;
    const seen = new IntersectionObserver(
      ([e]) => el.classList.toggle("lit", stay ? e.intersectionRatio >= 0.5 : e.isIntersecting),
      stay ? { rootMargin: "9999px 0px -42% 0px", threshold: 0.5 } : { rootMargin: "-50% 0px -50% 0px" },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, [stay]);
  return <div ref={ref} className={className}>{children}</div>;
}

/** Paragraph that lights up word by word as it is scrolled past. */
export function Statement({ text, as: Tag = "p", className = "" }: { text: string; as?: "p" | "h2"; className?: string }) {
  const words = text.split(" ");
  const ref = useTravel<HTMLParagraphElement>((el, t) => {
    const lit = ((t - 0.2) / 0.4) * words.length;
    [...el.children].forEach((w, i) => ((w as HTMLElement).style.opacity = String(Math.min(1, Math.max(0.2, lit - i)))));
  });
  return (
    <Tag ref={ref} className={`title ${className}`}>
      {words.map((w, i) => <span key={i}>{i > 0 && " "}{w}</span>)}
    </Tag>
  );
}

/** Follows the mouse with a label over anything marked data-cursor="…". */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    const move = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      el.style.translate = `${e.clientX}px ${e.clientY}px`;
      el.classList.toggle("on", !!target);
      if (target) el.firstElementChild!.textContent = target.getAttribute("data-cursor");
    };
    const hide = () => el.classList.remove("on");
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", hide, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("scroll", hide);
    };
  }, []);
  return <div ref={ref} className="cursor-tag" aria-hidden="true"><span /></div>;
}
