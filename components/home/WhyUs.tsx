import {
  Clock,
  FileCheck,
  KeyRound,
  LifeBuoy,
  MessagesSquare,
  MonitorPlay,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const reasons = [
  {
    icon: FileCheck,
    title: "Fixed quote before we start",
    body: "A written scope, timeline and price after a free call — so the cost never surprises you.",
  },
  {
    icon: MonitorPlay,
    title: "Progress you can click",
    body: "Regular demos on a live staging link. You test real software, not slides.",
  },
  {
    icon: MessagesSquare,
    title: "Talk to the people building it",
    body: "No account managers in between. Plain language over call, WhatsApp or email.",
  },
  {
    icon: KeyRound,
    title: "You own everything",
    body: "Source code, designs and accounts are yours once the project is paid for.",
  },
  {
    icon: LifeBuoy,
    title: "Support after launch",
    body: "Monitoring, fixes, updates and new features on a monthly plan.",
  },
  {
    icon: Clock,
    title: "Quick replies",
    body: "Every enquiry gets an answer within 1–2 business days.",
  },
];

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="py-20 md:py-28">
      <Container width="7xl" className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="why-title"
            eyebrow="Why NUVYRIX"
            title="A software partner that's easy to work with"
            description="Good software is only half the job. The other half is a process that keeps you informed and in control from day one."
          />
        </div>
        <ul data-stagger className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <li
                key={reason.title}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-sky-300">
                  <Icon size={20} strokeWidth={1.8} aria-hidden />
                </span>
                <h3 className="text-lg font-semibold">{reason.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {reason.body}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
