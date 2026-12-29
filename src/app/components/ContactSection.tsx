import { cloneElement, useEffect, useId, useRef, useState, type FormEvent, type ReactElement } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { EMAIL } from "../../content/social";
import { plans } from "./PricingSection";
import { Reveal, Title } from "./site/motion";
import { ArrowTile, Container } from "./site/ui";

/** Label, control and error message, linked for screen readers. */
function Field({ label, error, children }: { label: string; error?: string; children: ReactElement<Record<string, unknown>> }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[0.9rem] font-semibold text-white">{label}</label>
      {cloneElement(children, { id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : undefined })}
      {error && <p id={`${id}-error`} className="mt-2 text-[0.9rem] font-medium text-[#ff8f8f]">{error}</p>}
    </div>
  );
}

function Select({ placeholder, options, onChange, ...props }: { placeholder: string; options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative">
      <select {...props} onChange={(e) => onChange(e.target.value)} className="field cursor-pointer appearance-none pr-10">
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brand" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M2.5 4.5L7 9l4.5-4.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    </div>
  );
}

function Phone({ id, ...props }: { id?: string; country: string; value: string; onChange: (value: string, data: any) => void }) {
  return (
    <div className="bysoban-phone">
      <PhoneInput {...props} enableSearch searchPlaceholder="Search country" inputProps={{ id, name: "whatsapp" }} />
    </div>
  );
}

type ContactProps = {
  selectedPackage?: string;
  onPackageChange?: (pkg: string) => void;
  /** Preselects the project type, e.g. from a service page link. */
  projectType?: string;
  /** Uses an h1 when this is the main content of the page. */
  asPage?: boolean;
};

const PROJECT_TYPES = [
  "Mobile App Design",
  "Website Design",
  "Website Design & Build",
  "Web App & SaaS",
  "Wireframing",
  "Prototyping",
  "User Testing",
  "Other",
];

/** Same limit as api/contact.js. */
const MAX_MESSAGE = 4000;

export function ContactSection({ selectedPackage, onPackageChange, projectType, asPage }: ContactProps) {
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "", timeline: "", projectType: "", package: selectedPackage ?? "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string; captcha?: string }>({});
  // Sync package when parent updates it (e.g. clicking Get Started from pricing)
  useEffect(() => {
    if (selectedPackage) {
      setForm((p) => ({ ...p, package: selectedPackage }));
    }
  }, [selectedPackage]);

  useEffect(() => {
    if (projectType && PROJECT_TYPES.includes(projectType)) {
      setForm((p) => ({ ...p, projectType }));
    }
  }, [projectType]);

  // Math CAPTCHA
  // Fixed initial values so prerendered HTML matches; randomised on mount below.
  const [mathA, setMathA] = useState(1);
  const [mathB, setMathB] = useState(1);
  const [mathAnswer, setMathAnswer] = useState("");
  const [mathError, setMathError] = useState(false);
  const [phoneCountry, setPhoneCountry] = useState("us");

  const refreshMath = () => {
    setMathA(Math.floor(Math.random() * 9) + 1);
    setMathB(Math.floor(Math.random() * 9) + 1);
    setMathAnswer("");
    setMathError(false);
  };

  useEffect(refreshMath, []);

  const formRef = useRef<HTMLFormElement>(null);
  const busy = useRef(false);

  // Take people to the first field that needs fixing.
  useEffect(() => {
    if (Object.values(errors).some(Boolean) && document.activeElement?.getAttribute("type") === "submit") {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [errors]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    setStatus("idle");
    // Validate fields
    const newErrors: { name?: string; email?: string; message?: string; captcha?: string } = {};
    if (!form.name.trim()) newErrors.name = "Please enter your name";
    if (!form.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (form.message.length > MAX_MESSAGE) newErrors.message = "Please keep your message under 4,000 characters";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Validate math CAPTCHA
    if (!mathAnswer.trim()) {
      setMathError(true);
      setErrors((p) => ({ ...p, captcha: "Please answer the captcha" }));
      return;
    }
    if (parseInt(mathAnswer, 10) !== mathA + mathB) {
      setMathError(true);
      setErrors((p) => ({ ...p, captcha: "Wrong answer, please try again" }));
      refreshMath();
      return;
    }
    setErrors({});
    setMathError(false);

    busy.current = true;
    setStatus("sending");
    try {
      // The function in api/contact.js passes the message on and answers ok only once it was accepted.
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok || (await res.json()).ok !== true) throw new Error("Message not accepted");
      setStatus("success");
      setForm({ name: "", email: "", whatsapp: "", timeline: "", projectType: "", package: "", message: "" });
      setMathAnswer("");
      refreshMath();
    } catch {
      setStatus("error");
    } finally {
      busy.current = false;
    }
  };

  const set = (key: keyof typeof form) => (value: string) => {
    setForm((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  return (
    <section id="contact" className={asPage ? "pt-28 md:pt-36" : "bg-ink"}>
      <Container>
        <div className="on-lime relative overflow-hidden bg-brand p-3 md:p-6">
          <span aria-hidden="true" className="absolute -top-32 left-[2%] h-[46rem] w-40 rotate-[32deg] rounded-full bg-[#b9e23c]" />
          <span aria-hidden="true" className="absolute left-[20%] top-40 h-[46rem] w-40 rotate-[32deg] rounded-full bg-[#b9e23c]" />

          <div className="relative grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col px-3 pb-2 pt-8 text-ink md:px-6 lg:col-span-6 lg:py-10">
              <Title
                as={asPage ? "h1" : "h2"}
                text={asPage ? "Hire a UI/UX designer" : "Let’s build something great"}
                muted={asPage ? "for your next project" : undefined}
                mutedClass="text-[#5c7612]"
                className="max-w-[11ch] text-[clamp(2.6rem,6vw,5.8rem)]"
              />
              <p className="mt-8 max-w-[40ch] text-lg font-medium leading-relaxed">
                Tell me about your project, or just the idea you have so far. You’ll hear back from me within 24 hours.
              </p>
              <div className="mt-12 lg:mt-auto">
                <p className="font-medium">Prefer email?</p>
                <a href={`mailto:${EMAIL}`} className="mt-1 inline-block break-all text-[clamp(1.1rem,2vw,1.6rem)] font-bold tracking-[-0.03em] underline decoration-2 underline-offset-4 hover:no-underline">{EMAIL}</a>
              </div>
            </div>

            <Reveal className="flex flex-col gap-5 bg-ink p-5 sm:p-8 lg:col-span-6">
              {/* "contents" keeps the fields laid out by the box around the form. */}
              <form ref={formRef} method="post" noValidate onSubmit={handleSubmit} className="contents">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" error={errors.name}>
                  <input className="field" autoComplete="name" placeholder="Your name" value={form.name} onChange={(e) => set("name")(e.target.value)} />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input className="field" type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={(e) => set("email")(e.target.value)} />
                </Field>
                <Field label="Project type">
                  <Select placeholder="Choose a type" value={form.projectType} onChange={set("projectType")} options={PROJECT_TYPES} />
                </Field>
                <Field label="Package">
                  <Select
                    placeholder="Choose a package"
                    value={form.package}
                    onChange={(v) => {
                      set("package")(v);
                      onPackageChange?.(v);
                    }}
                    options={plans.map((p) => `${p.name} — ${p.price}`)}
                  />
                </Field>
              </div>
              <Field label="WhatsApp number (optional)">
                <Phone
                  country={phoneCountry}
                  value={form.whatsapp}
                  onChange={(v, data) => {
                    setForm((p) => ({ ...p, whatsapp: v }));
                    if (data?.countryCode) setPhoneCountry(data.countryCode);
                  }}
                />
              </Field>
              <Field label="Message" error={errors.message}>
                <textarea className="field resize-none" rows={5} placeholder="What are you building, and when do you need it?" value={form.message} onChange={(e) => set("message")(e.target.value)} />
              </Field>
              <Field label={`Quick check: what is ${mathA} + ${mathB}?`} error={errors.captcha}>
                <input
                  className="field max-w-32"
                  inputMode="numeric"
                  value={mathAnswer}
                  onChange={(e) => {
                    setMathAnswer(e.target.value);
                    setErrors((p) => ({ ...p, captcha: undefined }));
                  }}
                />
              </Field>
              <div aria-live="polite">
                {status === "success" && <p className="font-semibold text-brand">Message sent. I’ll get back to you within 24 hours.</p>}
                {status === "error" && <p className="font-semibold text-[#ff8f8f]">That didn’t send. Please try again or email me directly.</p>}
              </div>
              <button type="submit" disabled={status === "sending"} className="group flex w-full cursor-pointer items-center justify-between bg-white p-1.5 pl-5 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-70">
                {status === "sending" ? "Sending…" : "Send message"}
                <ArrowTile className="h-11 w-11 bg-brand text-ink" />
              </button>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
