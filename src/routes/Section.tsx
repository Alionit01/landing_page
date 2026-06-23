import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { PageSection } from "@/components/PageSection";
import { fadeUp } from "./landingData";

interface SectionProps {
  id: string;
  refCb: (el: HTMLElement | null) => void;
  kicker: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, refCb, kicker, title, children }: SectionProps) {
  return (
    <PageSection id={id} refCb={refCb}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeUp} className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {kicker}
        </motion.div>
        <motion.h2 variants={fadeUp} className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-5xl">
          {title}
        </motion.h2>
        <motion.div variants={fadeUp}>{children}</motion.div>
      </motion.div>
    </PageSection>
  );
}
