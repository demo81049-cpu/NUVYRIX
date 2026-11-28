import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";
import { services, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Software Development Services in Kolkata",
  description:
    "Web application development, CRM and admin dashboards, Android and iOS mobile apps, e-commerce, business websites, UI/UX design, integrations, hosting and support — by NUVYRIX in Kolkata.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "NUVYRIX software development services",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${siteConfig.url}/services/${service.slug}`,
            name: service.title,
          })),
        }}
      />

      <PageHero
        breadcrumbs={[{ label: "Services" }]}
        title="Software development services in Kolkata"
        description="Web applications, CRM and admin dashboards, mobile apps, e-commerce and business websites — planned, designed, built and supported by one team."
      >
        <ul className="flex flex-wrap gap-2.5">
          {services.map((service) => (
            <li key={service.slug}>
              <a
                href={`#${service.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 text-sm text-slate-200 transition-colors hover:border-white/50 hover:text-white"
              >
                {service.shortTitle}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="py-20 md:py-24">
        <Container width="7xl" className="flex flex-col gap-7">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.slug}
                id={service.slug}
                data-reveal
                className="grid scroll-mt-24 gap-10 rounded-[20px] border border-border bg-card p-7 md:p-10 lg:grid-cols-2"
              >
                <div className="flex flex-col gap-3.5">
                  <span className="flex h-13 w-13 items-center justify-center rounded-[14px] bg-primary-soft text-primary-strong">
                    <Icon size={26} strokeWidth={1.8} aria-hidden />
                  </span>
                  <h2 className="text-[28px] font-bold leading-tight md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="text-[17px] leading-relaxed text-muted-foreground">
                    {service.intro}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button href={`/services/${service.slug}`}>
                      Learn more
                      <ArrowRight size={16} aria-hidden />
                    </Button>
                    <Button href="/contact" variant="outline">
                      Get an estimate
                    </Button>
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-3">
                    <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-primary-strong">
                      What we build
                    </h3>
                    <ul className="flex flex-col gap-2.5">
                      {service.builds.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-slate-800">
                          <Check size={18} strokeWidth={2.5} aria-hidden className="mt-0.5 shrink-0 text-primary-strong" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-primary-strong">
                      You get
                    </h3>
                    <ul className="flex flex-col gap-2.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-slate-800">
                          <Check size={18} strokeWidth={2.5} aria-hidden className="mt-0.5 shrink-0 text-secondary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}

          <p className="pt-4 text-center text-muted-foreground">
            Not sure which service you need?{" "}
            <Link href="/contact" className="font-semibold text-primary-strong hover:underline">
              Describe the problem
            </Link>{" "}
            and we&apos;ll recommend the simplest solution.
          </p>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
