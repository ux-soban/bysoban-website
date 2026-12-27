import { useState } from "react";
import { AboutCanvas } from "../components/AboutCanvas";
import { StatementSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";
import { HeroSection } from "../components/HeroSection";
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
      <div id="home"><HeroSection /></div>
      <MarqueeStrip />
      <div id="about">
        <StatementSection />
        <AboutCanvas />
      </div>
      <PortfolioSection />
      <div id="services" className="bg-panel"><ServicesSection /></div>
      <ProcessSection />
      <ReviewsSection />
      <PricingSection onSelectPackage={setSelectedPackage} />
      <FaqSection faqs={homeFaqs} />
      <ContactSection selectedPackage={selectedPackage} onPackageChange={setSelectedPackage} />
    </>
  );
}
