import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesStrip } from "@/components/ServicesStrip";
import { AboutSection } from "@/components/AboutSection";
import { StatsBanner } from "@/components/StatsBanner";
import { SolutionsTabsSection } from "@/components/SolutionsTabsSection";
import { GoogleWorkspaceSection } from "@/components/GoogleWorkspaceSection";
import { MicrosoftEcosystemSection } from "@/components/MicrosoftEcosystemSection";
import { CaseSolutionsSection } from "@/components/CaseSolutionsSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TeamSection } from "@/components/TeamSection";
import { FaqSection } from "@/components/FaqSection";
import { QuoteSection } from "@/components/QuoteSection";
import { Footer } from "@/components/Footer";

/**
 * CloudGen Infotech homepage — light-themed, interactive, and visually driven.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesStrip />
        <AboutSection />
        <StatsBanner />
        <SolutionsTabsSection />
        <GoogleWorkspaceSection />
        <MicrosoftEcosystemSection />
        <CaseSolutionsSection />
        <WhyChooseUsSection />
        <ProcessSection />
        <TeamSection />
        <FaqSection />
        <QuoteSection />
      </main>
      <Footer />
    </div>
  );
}
