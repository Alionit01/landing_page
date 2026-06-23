import { Section } from "./Section";
import { USE_CASES } from "./landingData";

interface UseCasesSectionProps {
  refCb: (el: HTMLElement | null) => void;
}

export function UseCasesSection({ refCb }: UseCasesSectionProps) {
  return (
    <Section id="usecases" refCb={refCb} kicker="03 — Teams" title="Made for every part of the delivery chain.">
      <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2">
        {USE_CASES.map((useCase) => (
          <div key={useCase.title} className="bg-background p-8 md:p-10">
            <h3 className="text-lg font-medium">{useCase.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{useCase.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
