import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { ProgressIndicator } from "@/components/ProgressIndicator";
import { Nav } from "@/components/Nav";
import { SECTIONS } from "./landingData";
import { HeroSection } from "./HeroSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { FeaturesSection } from "./FeaturesSection";
import { UseCasesSection } from "./UseCasesSection";
import { PricingSection } from "./PricingSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RouteGuard — Every Failed Delivery Costs You Money" },
      { name: "description", content: "A delivery reliability platform that validates addresses, flags risky orders, and keeps customers updated from checkout to drop-off." },
      { property: "og:title", content: "RouteGuard — Keep deliveries on track" },
      { property: "og:description", content: "Validate orders, reduce failed deliveries, and keep teams aligned with one shared delivery workflow." },
    ],
  }),
  component: Landing,
});

function Landing() {
  const [active, setActive] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SECTIONS.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { threshold: 0.5 }
    );

    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (index: number) => {
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <ProgressIndicator sections={SECTIONS} active={active} onJump={jumpTo} />

      <HeroSection refCb={(el: HTMLElement | null) => (sectionRefs.current[0] = el)} />
      <HowItWorksSection refCb={(el: HTMLElement | null) => (sectionRefs.current[1] = el)} />
      <FeaturesSection refCb={(el: HTMLElement | null) => (sectionRefs.current[2] = el)} />
      <UseCasesSection refCb={(el: HTMLElement | null) => (sectionRefs.current[3] = el)} />
      <PricingSection refCb={(el: HTMLElement | null) => (sectionRefs.current[4] = el)} />
    </div>
  );
}
