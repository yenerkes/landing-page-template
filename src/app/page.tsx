import { AiShowcase } from "@/components/landing/AiShowcase";
import { ChannelMarquee } from "@/components/landing/ChannelMarquee";
import { CollabSection } from "@/components/landing/CollabSection";
import { DevicesSection } from "@/components/landing/DevicesSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { FinalCta } from "@/components/landing/FinalCta";
import { Hero } from "@/components/landing/Hero";
import { OpenSourceSection } from "@/components/landing/OpenSourceSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { ProductSection } from "@/components/landing/ProductSection";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";

export default function Home() {
  return (
    <div id="top" className="min-h-dvh bg-paper">
      <div id="nav-sentinel" className="pointer-events-none h-px" aria-hidden="true" />
      <a
        href="#product"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:m-3 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <ChannelMarquee />
        <ProductSection />
        <AiShowcase />
        <CollabSection />
        <DevicesSection />
        <OpenSourceSection />
        <PricingSection />
        <FaqSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
