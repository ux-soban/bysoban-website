import { useState } from "react";
import { AboutCanvas } from "../components/AboutCanvas";
import { StatementSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";
import { HeroText } from "../components/HeroText";
import { MarqueeStrip } from "../components/MarqueeStrip";
import { PortfolioSection } from "../components/PortfolioSection";
import { PricingSection } from "../components/PricingSection";
import { ReviewsSection } from "../components/ReviewsSection";
import { ServicesSection } from "../components/ServicesSection";
import { FaqSection, ProcessSection } from "../components/site/ui";
import { homeFaqs } from "../../content/services";

export function HomePage() {
  const [selectedPackage, setSelectedPackage] = useState("");

  return (
    <>
      <div id="home"><HeroText /></div>
      <MarqueeStrip />
      <div id="about">
        <StatementSection />
        <AboutCanvas photo />
      </div>
      <PortfolioSection />
      <div id="services" className="bg-panel"><ServicesSection /></div>
      <ProcessSection />
      <ReviewsSection />
      <PricingSection onSelectPackage={setSelectedPackage} />
      <FaqSection join faqs={homeFaqs} />
      <ContactSection selectedPackage={selectedPackage} onPackageChange={setSelectedPackage} />
    </>
  );
}
