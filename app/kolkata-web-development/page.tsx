import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Process } from "@/components/home/Process";
import { WhyUs } from "@/components/home/WhyUs";
import { Container } from "@/components/layout/Container";
import { Faq } from "@/components/shared/Faq";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServicesGrid } from "@/components/shared/ServicesGrid";
import { Button } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";
import { projects, services, siteConfig } from "@/lib/site";

const description =
  "Web application, CRM, mobile app, e-commerce and website development for businesses in Kolkata and West Bengal, by NUVYRIX TECHNOLOGIES.";

export const metadata = createPageMetadata({
  title: "Software, Web & App Development Company in Kolkata",
  description,
  path: "/kolkata-web-development",
});

const localFaqs = [
  {
    q: "Is NUVYRIX based in Kolkata?",
    a: "Yes. NUVYRIX TECHNOLOGIES is based in Kolkata, West Bengal, and works with businesses across Kolkata, West Bengal, the rest of India and abroad.",
  },
  {
    q: "What can NUVYRIX build for my Kolkata business?",
    a: "Web applications, CRM and admin dashboards, Android and iOS apps, e-commerce stores and marketplaces, and business websites — plus hosting, integrations and support after launch.",
  },
  {
    q: "Can we meet or talk before starting?",
    a: "Yes. Every project starts with a free discovery call over phone, WhatsApp or video, followed by a written scope and fixed quote.",
  },
  {
    q: "How do I start?",
    a: "Send a short description of what you want to build through the contact page or WhatsApp, and we'll reply within 1–2 business days.",
  },
];

export default function KolkataPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Software development in Kolkata",
          serviceType: services.map((s) => s.title),
          description,
          provider: { "@id": `${siteConfig.url}/#organization` },
          areaServed: [
            {
              "@type": "City",
              name: "Kolkata",
              containedInPlace: { "@type": "AdministrativeArea", name: "West Bengal" },
            },
            { "@type": "AdministrativeArea", name: "West Bengal" },
          ],
        }}
      />

      <PageHero
        breadcrumbs={[{ label: "Kolkata" }]}
        eyebrow="Kolkata · West Bengal · India"
        title="Software, web and app development in Kolkata"
        description="NUVYRIX is a Kolkata software development company. We build web applications, CRMs, mobile apps, online stores and websites for local businesses — and for clients across India."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" size="lg">
            Discuss your project
            <ArrowRight size={18} aria-hidden />
          </Button>
          <Button href="/portfolio" variant="outline-dark" size="lg">
            View live projects
          </Button>
        </div>
      </PageHero>

      <section aria-labelledby="k-services" className="py-20 md:py-28">
        <Container width="7xl" className="flex flex-col gap-12">
          <SectionHeading
            id="k-services"
            eyebrow="What we build in Kolkata"
            title="Every kind of web and mobile application"
            description="Pick a service to see what's included, or tell us your problem and we'll recommend the right approach."
          />
          <ServicesGrid />
        </Container>
      </section>

      <WhyUs />

      <Process />

      <section aria-labelledby="k-work" className="py-20 md:py-28">
        <Container width="7xl" className="flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="k-work" eyebrow="Our work" title="Live products we've built" />
            <Link href="/portfolio" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-strong hover:underline">
              Full portfolio
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div data-stagger className="grid gap-6 md:grid-cols-2">
            {projects.slice(0, 2).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="k-faq" className="border-t border-border bg-white py-20 md:py-28">
        <Container width="4xl" className="flex flex-col gap-10">
          <SectionHeading id="k-faq" eyebrow="FAQ" title="Working with a Kolkata software company" />
          <Faq items={localFaqs} />
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
