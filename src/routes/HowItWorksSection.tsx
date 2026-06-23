import { Section } from "./Section";
import { HOW_STEPS } from "./landingData";

interface HowItWorksSectionProps {
  refCb: (el: HTMLElement | null) => void;
}

export function HowItWorksSection({ refCb }: HowItWorksSectionProps) {
  return (
    <Section id="how" refCb={refCb} kicker="01 — Flow" title="Three steps that keep deliveries moving.">
      <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
        {HOW_STEPS.map((step, index) => (
          <div key={step.title} className="bg-background p-8 md:p-10">
            <div className="font-mono text-xs text-muted-foreground">0{index + 1}</div>
            <step.icon className="mt-6 h-5 w-5 text-accent" />
            <h3 className="mt-5 text-lg font-medium">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
