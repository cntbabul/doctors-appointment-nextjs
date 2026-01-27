import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { PricingSection } from "@/components/PricingSection";
import { Testimonials } from "@/components/Testimonials";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <div className="min-h-screen  bg-slate-950 relative overflow-hidden">
      {/* Global Background Effects for the whole page */}
      <div className="inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none fixed z-0" />

      {/* Main Content */}
      <div className="relative z-10">
        <Hero />
        <Features />
        <PricingSection />
        <Testimonials />
        <CTA />
      </div>
    </div>
  );
}
