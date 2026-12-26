const bars = [38, 62, 48, 80, 100, 58, 72];

/** A small design canvas: the cursor edits the selected card in a loop. Decorative, timed in portfolio.css. */
export function HeroKit() {
  return (
    <div aria-hidden="true" className="kit sharpen hidden lg:block" style={{ animationDelay: "700ms" }}>
      <div className="kit-frame">
        <span className="kit-name">Activity card</span>
        <div className="kit-card">
          <p className="flex items-center justify-between">
            <span className="text-[1.15em] font-bold tracking-[-0.03em]">Activity</span>
            <span className="kit-chip">Week</span>
          </p>
          <div className="kit-bars">
            {bars.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${900 + i * 70}ms, 0s` }} />)}
          </div>
        </div>
        <b /><b /><b /><b />
      </div>

      <div className="kit-panel">
        <p>Brand fill<span className="kit-switch"><i /></span></p>
        <p>Radius<span className="kit-track"><i /></span></p>
        <p>Colors<span className="flex gap-[0.4em]"><i className="kit-dot bg-brand" /><i className="kit-dot bg-white" /><i className="kit-dot bg-ink" /></span></p>
      </div>

      <div className="kit-type">
        <span className="text-[3.1em] font-bold leading-none tracking-[-0.06em]">Aa</span>
        <span className="text-[0.75em] font-semibold leading-tight">Plus Jakarta Sans</span>
      </div>

      <div className="kit-cursor">
        <svg viewBox="0 0 20 20" className="h-[1.5em] w-[1.5em]"><path d="M2 1.5 18 8l-7 2.6L8 18z" fill="#fff" stroke="#080808" strokeWidth="1.4" strokeLinejoin="round" /></svg>
        <span>Soban</span>
      </div>
    </div>
  );
}
