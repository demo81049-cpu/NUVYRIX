import Image from "next/image";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Process } from "@/components/home/Process";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createPageMetadata } from "@/lib/seo";
import { projects, services, siteConfig, values } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About NUVYRIX — Software Development Company in Kolkata",
  description:
    "NUVYRIX TECHNOLOGIES is a Kolkata software development company building web apps, CRMs, mobile apps and websites for businesses across India.",
  path: "/about",
});

const facts = [
  { value: String(projects.length), label: "Live products shipped" },
  { value: String(services.length), label: "Services under one roof" },
  { value: "4", label: "Clear stages, idea to launch" },
  { value: "1–2", label: "Business days to reply" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About" }]}
        title="A software team that ships, from Kolkata"
        description={`${siteConfig.fullName} designs, builds and supports web applications, CRMs, mobile apps and websites for businesses in ${siteConfig.city}, across India and abroad.`}
      />

      <section className="py-20 md:py-28">
        <Container width="7xl" className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border">
            <Image
              src="/about-team.jpg"
              alt="Developers collaborating around laptops at a table"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div data-reveal className="flex flex-col gap-5">
            <SectionHeading eyebrow="Why we exist" title="From idea to working software" />
            <p className="text-lg leading-relaxed text-muted-foreground">
              Too many projects stall between a pretty mockup and a working
              product. We close that gap — designing and developing web
              applications, dashboards, mobile apps and websites end to end,
              then staying close enough to help you grow after launch.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              You work directly with the people building your product: plain
              language, a written scope and a fixed quote before work starts,
              and regular demos while we build.
            </p>
          </div>
        </Container>
      </section>

      <section aria-label="NUVYRIX at a glance" className="pb-20 md:pb-28">
        <Container width="7xl">
          <dl data-stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-border bg-card p-6">
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="mt-2 font-display text-4xl font-bold text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-t border-border bg-white py-20 md:py-28">
        <Container width="7xl" className="flex flex-col gap-12">
          <SectionHeading eyebrow="Values" title="How we work with clients" />
          <div data-stagger className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-7">
                <h3 className="text-xl font-semibold">{value.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Process />
      <FinalCTA />
    </>
  );
}
