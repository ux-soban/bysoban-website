import { useState } from "react";
import { AboutCanvas } from "../components/AboutCanvas";
import { StatementSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";
import { HeroSection } from "../components/HeroSection";
import { HeroText } from "../components/HeroText";
import { MarqueeStrip } from "../components/MarqueeStrip";
import { PortfolioSection } from "../components/PortfolioSection";
import { PricingSection } from "../components/PricingSection";
import { ServicesSection } from "../components/ServicesSection";
import { FaqSection, ProcessSection } from "../components/site/ui";
import { variant } from "../variant";
import { homeFaqs } from "../../content/services";

export function HomePage() {
  const [selectedPackage, setSelectedPackage] = useState("");

  return (
    <>
      <div id="home">{variant() === "c" ? <HeroText /> : <HeroSection />}</div>
      <MarqueeStrip />
      <div id="about">
        <StatementSection />
        <AboutCanvas photo={variant() === "c"} />
      </div>
      <PortfolioSection />
      <div id="services" className="bg-panel"><ServicesSection /></div>
      <ProcessSection />
      <PricingSection onSelectPackage={setSelectedPackage} />
      <FaqSection faqs={homeFaqs} />
      <ContactSection selectedPackage={selectedPackage} onPackageChange={setSelectedPackage} />
    </>
  );
}
