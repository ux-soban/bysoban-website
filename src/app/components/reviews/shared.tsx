import type { Review } from "../../../content/reviews";

/** The logo's two slanted bars, used as a quotation mark. */
export const QuoteMark = ({ className = "" }: { className?: string }) => (
  <span aria-hidden="true" className={`quote-mark ${className}`}><i className="slash" /><i className="slash" /></span>
);

/** The quote split into words, so each one can move on its own. Words inside `key` are marked. */
export function Words({ review }: { review: Review }) {
  const from = review.quote.indexOf(review.key);
  const to = from + review.key.length;
  let at = 0;
  return (
    <>
      {review.quote.split(" ").map((w, i) => {
        const start = at;
        at += w.length + 1;
        return (
          <span key={i}>
            {i > 0 && " "}
            <span className={`quote-word ${start >= from && start < to ? "is-key" : ""}`}><span style={{ transitionDelay: `${i * 32}ms` }}>{w}</span></span>
          </span>
        );
      })}
    </>
  );
}

export const By = ({ review }: { review: Review }) => (
  <span className="review-by"><strong>{review.name}</strong><span><i aria-hidden="true" className="slash" />{review.country}</span></span>
);
