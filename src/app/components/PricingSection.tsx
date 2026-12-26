import { Reveal } from "./site/motion";
import { ArrowTile, Container, SectionHead } from "./site/ui";

export const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "$149",
    featured: false,
    features: [
      "1 design deliverable",
      "Up to 5 screens",
      "Responsive design",
      "Unlimited revisions",
      "Figma source file",
      "5-day delivery",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: "$349",
    badge: "Most Popular",
    featured: true,
    features: [
      "Up to 15 screens",
      "Full UI design",
      "Responsive design",
      "Unlimited revisions",
      "Figma source file",
      "Design system",
      "10-day delivery",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$799",
    featured: false,
    features: [
      "Up to 30 screens",
      "Full UI design",
      "Responsive design",
      "Unlimited revisions",
      "Figma source file",
      "Design system",
      "User testing session",
      "Priority delivery",
      "1 month support",
    ],
  },
];

const HIDDEN = ["1 month support", "User testing session", "Priority delivery"];

export function PricingSection({ onSelectPackage }: { onSelectPackage: (pkg: string) => void }) {
  return (
    <section id="pricing" className="bg-panel py-24 md:py-36">
      <Container>
        <SectionHead label="Pricing" text="Simple plans," muted="clear prices">
          <p className="mt-8 max-w-[48ch] text-lg leading-relaxed text-soft">Pay once per project. Pick the package that fits your number of screens, and I’ll take it from there.</p>
        </SectionHead>

        <div className="mt-14 grid gap-2 md:mt-20 lg:grid-cols-3">
          {plans.map((plan, i) => {
            const lime = plan.featured;
            return (
              <Reveal key={plan.id} delay={i * 90} className="flex">
                <div className={`flex w-full flex-col p-7 md:p-9 ${lime ? "on-lime bg-brand text-ink" : "bg-card text-white"}`}>
                  <div className="flex min-h-9 items-center justify-between gap-4">
                    <h3 className="text-2xl font-bold uppercase tracking-[-0.045em]">{plan.name}</h3>
                    {plan.badge && <span className="bg-ink px-3 py-1.5 text-[0.85rem] font-bold text-brand">Most popular</span>}
                  </div>
                  <p className="title mt-14 text-[clamp(4rem,6.6vw,6.4rem)]">{plan.price}</p>
                  <p className={`mt-3 font-medium ${lime ? "" : "text-soft"}`}>per project, paid once</p>
                  <ul className={`mb-10 mt-10 border-t ${lime ? "border-ink/25" : "border-line"}`}>
                    {plan.features.filter((f) => !HIDDEN.includes(f)).map((f) => (
                      <li key={f} className={`flex items-center gap-4 border-b py-3.5 font-medium ${lime ? "border-ink/25" : "border-line"}`}>
                        <span aria-hidden="true" className={`slash ${lime ? "text-ink" : "text-brand"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`group mt-auto flex w-full cursor-pointer items-center justify-between p-1.5 pl-5 font-bold ${lime ? "bg-ink text-white" : "bg-[#262626] text-white"}`}
                    onClick={() => {
                      onSelectPackage(`${plan.name} — ${plan.price}`);
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Choose {plan.name}
                    <ArrowTile className="h-11 w-11 bg-brand text-ink" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
