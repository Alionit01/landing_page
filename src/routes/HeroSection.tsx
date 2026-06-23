// src/routes/_components/HeroSection.tsx  (or wherever you keep your landing components)

import { motion } from "framer-motion";
import { PageSection } from "@/components/PageSection";
import { fadeUp } from "./landingData";

interface HeroSectionProps {
  refCb: (el: HTMLElement | null) => void;
}

const HERO_FEATURES = [
  {
    label: "Address checks before dispatch",
    description: "Catch missing apartment numbers, invalid postcodes, and risky delivery details before an order leaves the warehouse.",
  },
  {
    label: "Real-time delivery visibility",
    description: "Track status changes, exceptions, and handoff points in one place so your team always knows what happened next.",
  },
  {
    label: "Built for growing teams",
    description: "Give operations and support a shared system for fewer failed drops, faster fixes, and cleaner customer communication.",
  },
];

export function HeroSection({ refCb }: HeroSectionProps) {
  return (
    <PageSection 
      id="hero" 
      refCb={refCb} 
      className="min-h-screen items-center pt-28 pb-20"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="mx-auto flex w-full max-w-6xl flex-col gap-12"
      >
        <motion.div variants={fadeUp} className="max-w-2xl space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-accent">
            We help small businesses deliver their products reliably, on time, every time.
          </p>
          
          <h1 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Every Failed Delivery <span className="text-accent">Costs You Money </span>
          </h1>
          
          <p className="text-lg leading-8 text-muted-foreground sm:text-xl">
            We help online businesses prevent missed deliveries by validating addresses, flagging risky orders, and keeping customers informed from checkout to drop-off.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <a 
            href="#pricing" 
            className="btn-primary inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium"
          >
            Start free
          </a>
          <a 
            href="#how" 
            className="btn-secondary inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium"
          >
            See the flow
          </a>
        </motion.div>

        <motion.div 
          variants={fadeUp} 
          className="grid gap-4 md:grid-cols-3 pt-4"
        >
          {HERO_FEATURES.map((feature) => (
            <div 
              key={feature.label} 
              className="rounded-3xl border border-border bg-surface p-6 shadow-sm"
            >
              <p className="text-sm font-semibold text-foreground">{feature.label}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </PageSection>
  );
}