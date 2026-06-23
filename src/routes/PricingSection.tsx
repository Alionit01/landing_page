import { Section } from "./Section";
import { PRICING_PLANS } from "./landingData";

interface PricingSectionProps {
  refCb: (el: HTMLElement | null) => void;
}

export function PricingSection({ refCb }: PricingSectionProps) {
  return (
    <Section id="pricing" refCb={refCb} kicker="04 — Plans" title="Pricing that scales with delivery volume.">
      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`card-surface flex flex-col rounded-xl p-8 ${plan.primary ? "ring-1 ring-accent" : ""}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-medium">{plan.name}</h3>
              {plan.primary && (
                <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent">
                  Popular
                </span>
              )}
            </div>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
              <span className="text-xs text-muted-foreground">{plan.tag}</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-accent" /> {feature}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className={`mt-10 inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium ${
                plan.primary ? "btn-primary" : "btn-secondary"
              }`}
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>
      <footer className="mt-24 border-t border-border pt-8 text-xs text-muted-foreground">
        © {new Date().getFullYear()} RouteGuard. All rights reserved.
      </footer>
    </Section>
  );
}
