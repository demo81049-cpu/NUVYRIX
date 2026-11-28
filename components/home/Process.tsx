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
      <Container width="7xl" className="flex flex-col gap-14">
        <SectionHeading
          id="process-title"
          eyebrow="How we work"
          title="A clear path from idea to launch"
          description="Four stages, one team, and a working link to check at every step."
        />
        <ol data-stagger className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Connector line behind the step markers (desktop) */}
          <span
            aria-hidden
            className="absolute left-6 right-6 top-6 hidden h-px bg-gradient-to-r from-primary via-primary/40 to-secondary/60 lg:block"
          />
          {processSteps.map((step) => (
            <li key={step.step} className="relative flex flex-col gap-3">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-white font-display text-sm font-semibold text-primary-strong shadow-[0_0_0_6px_#ffffff]">
                {step.step}
              </span>
              <h3 className="pt-2 text-xl font-semibold">{step.title}</h3>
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
