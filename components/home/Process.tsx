import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { processSteps } from "@/lib/site";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="border-y border-border bg-white py-20 md:py-28"
    >
      <Container width="7xl" className="flex flex-col gap-12">
        <SectionHeading
          id="process-title"
          eyebrow="How we work"
          title="A clear path from idea to launch"
        />
        <ol data-stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li
              key={step.step}
              className="flex flex-col gap-2.5 border-t-2 border-primary pt-5"
            >
              <span className="font-display text-sm font-semibold text-primary-strong">
                {step.step}
              </span>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
