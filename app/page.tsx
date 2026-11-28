import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { WhyUs } from "@/components/home/WhyUs";
import { Container } from "@/components/layout/Container";
import { Faq } from "@/components/shared/Faq";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServicesGrid } from "@/components/shared/ServicesGrid";
import { createPageMetadata } from "@/lib/seo";
import { engagementModels, faqs, projects, techStack } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Software Development Company in Kolkata — Web Apps, CRM & Mobile Apps",
  description:
    "NUVYRIX is a software development company in Kolkata building web applications, CRM and admin dashboards, Android and iOS apps, e-commerce stores and business websites.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Live products strip */}
      <section
        aria-label="Live products we have built"
        className="border-b border-border bg-white py-7"
      >
        <Container
          width="7xl"
          className="flex flex-wrap items-center justify-between gap-6"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Live products we&apos;ve built
          </p>
          <ul className="flex flex-wrap gap-x-10 gap-y-3 font-display text-xl font-semibold text-slate-700">
            {projects.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-strong"
                >
                  {project.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <section
        id="services"
        aria-labelledby="services-title"
        className="py-20 md:py-28"
      >
        <Container width="7xl" className="flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="services-title"
              eyebrow="Services"
              title="Every kind of web and mobile application, under one roof"
              description="From a company website to a full CRM or a customer app on Google Play — we plan, design, build, deploy and support it."
            />
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-strong hover:underline"
            >
              All services
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ServicesGrid />
        </Container>
      </section>

      <WhyUs />

      <Process />

      {/* Work */}
      <section id="work" aria-labelledby="work-title" className="py-20 md:py-28">
        <Container width="7xl" className="flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="work-title"
              eyebrow="Selected work"
              title="Products live in the market today"
            />
            <Link
              href="/portfolio"
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-strong hover:underline"
            >
              Full portfolio
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div data-stagger className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* Technology */}
      <section
        aria-labelledby="tech-title"
        className="bg-ink py-20 text-white md:py-24"
      >
        <Container width="7xl" className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            id="tech-title"
            tone="dark"
            eyebrow="Technology"
            title="Modern, proven stack. No lock-in."
            description="We use well-supported tools so your product is fast, secure and easy for any developer to maintain."
          />
          <ul className="flex flex-wrap gap-2.5">
            {techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/15 px-4 py-2.5 text-sm text-slate-200"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Engagement models */}
      <section
        id="engagement"
        aria-labelledby="engagement-title"
        className="py-20 md:py-28"
      >
        <Container width="7xl" className="flex flex-col gap-12">
          <SectionHeading
            id="engagement-title"
            eyebrow="Ways to work with us"
            title="Pick the model that fits your stage"
            description="Every engagement starts with a free call and a written proposal."
          />
          <div data-stagger className="grid gap-5 md:grid-cols-3">
            {engagementModels.map((model) => (
              <article
                key={model.name}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8"
              >
                <h3 className="text-[22px] font-semibold">{model.name}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {model.description}
                </p>
                <p className="text-sm text-slate-700">
                  <span className="font-semibold">Best for:</span>{" "}
                  {model.bestFor}
                </p>
                <Link
                  href="/contact"
                  className="mt-auto inline-flex min-h-11 items-center justify-center rounded-[10px] border border-border px-4 font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary-strong"
                >
                  Discuss this option
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="border-t border-border bg-white py-20 md:py-28"
      >
        <Container width="4xl" className="flex flex-col gap-10">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title="Questions clients ask us"
          />
          <Faq items={faqs} />
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
