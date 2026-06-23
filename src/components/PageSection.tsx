import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * PageSection — wraps each slide with:
 *  - small parallax (content drifts ~20px as you scroll past)
 *  - PDF-like page-flip on entry (subtle perspective rotateX)
 */
export function PageSection({
  id,
  refCb,
  children,
  className = "",
}: {
  id: string;
  refCb: (el: HTMLElement | null) => void;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // tiny parallax: content drifts up ~24px across full scroll-through
  const y = useTransform(scrollYProgress, [0, 1], [24, -24]);
  // page-flip: entry rotateX from -8° to 0° within first 40%
  const rotateX = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [-8, 0, 0, 6]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 1, 1, 0.6]);

  return (
    <section
      id={id}
      ref={(el) => {
        ref.current = el;
        refCb(el);
      }}
      className={`relative flex min-h-screen items-center px-6 py-24 ${className}`}
      style={{ perspective: "1400px" }}
    >
      <motion.div
        style={{ y, rotateX, opacity, transformOrigin: "50% 0%" }}
        className="mx-auto w-full max-w-6xl will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
