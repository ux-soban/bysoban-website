const items = ["SaaS dashboards", "Mobile apps", "Websites", "Wireframes", "Prototypes", "Design systems"];

export function MarqueeStrip() {
  return (
    <div className="overflow-hidden border-b border-line py-7 md:py-9" aria-hidden="true">
      <div className="animate-marquee flex w-max">
        {[0, 1, 2, 3].map((n) =>
          items.map((item) => (
            <span key={n + item} className="title flex items-center whitespace-nowrap text-[clamp(1.4rem,2.6vw,2.4rem)] text-white">
              {item}
              <span className="slash mx-8 text-brand md:mx-12" />
            </span>
          )),
        )}
      </div>
    </div>
  );
}
