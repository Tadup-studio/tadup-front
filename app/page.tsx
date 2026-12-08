import { LandingMotion } from "@/components/landing/landing-motion";
import { Intro } from "@/components/landing/intro";
import { Navigation } from "@/components/landing/navigation";
import { About, Contact, Partners, FAQ, Footer, Packs } from "@/components/landing/sections";
import { Services } from "@/components/landing/services";
import { LeadProvider } from "@/components/lead/lead-provider";
import { MobileLeadDock } from "@/components/lead/mobile-lead-dock";

export default function Home() {
  return (
    <LeadProvider>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div id="top" />
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Intro />
        <Services />
        <Packs />
        <About />
        <Partners />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <MobileLeadDock />
      <LandingMotion />
    </LeadProvider>
  );
}
