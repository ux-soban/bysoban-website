import { useSearchParams } from "react-router";
import { ContactSection } from "../components/ContactSection";
import { FaqSection } from "../components/site/ui";
import { homeFaqs } from "../../content/services";

export function ContactPage() {
  const [params] = useSearchParams();
  return (
    <div>
      <ContactSection asPage projectType={params.get("type") ?? undefined} />
      <FaqSection faqs={homeFaqs} text="Before" muted="you write" onContactPage />
    </div>
  );
}
