import { Section } from "./Section";
import { FEATURES } from "./landingData";

interface FeaturesSectionProps {
  refCb: (el: HTMLElement | null) => void;
}

export function FeaturesSection({ refCb }: FeaturesSectionProps) {
  return (
    <Section id="features" refCb={refCb} kicker="02 — Benefits" title="Built to reduce missed deliveries.">
      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="card-surface rounded-xl p-6">
            <feature.icon className="h-5 w-5 text-accent" />
            <h3 className="mt-5 text-base font-medium">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
