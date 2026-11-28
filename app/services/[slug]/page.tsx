import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Container } from "@/components/layout/Container";
import { Faq } from "@/components/shared/Faq";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";
import { getService, processSteps, services, siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return createPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const pageUrl = `${siteConfig.url}/services/${service.slug}`;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceFaqs = [
    {
      q: `Do you offer ${service.shortTitle.toLowerCase()} in Kolkata?`,
      a: `Yes. NUVYRIX is based in Kolkata, West Bengal, and provides ${service.title.toLowerCase()} for businesses in Kolkata, across India and abroad.`,
    },
    {
      q: "How is the cost decided?",
      a: "After a free discovery call we send a written scope with a fixed quote, so you know the full cost before work starts.",
    },
    {
      q: "Will I own the work?",
      a: "Yes. Once the project is paid for, the source code, designs and accounts are yours.",
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${pageUrl}#service`,
              name: service.title,
              serviceType: service.title,
              description: service.intro,
              url: pageUrl,
              provider: { "@id": `${siteConfig.url}/#organization` },
              areaServed: [
                { "@type": "City", name: "Kolkata" },
                { "@type": "AdministrativeArea", name: "West Bengal" },
                { "@type": "Country", name: "India" },
              ],
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
                { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
                { "@type": "ListItem", position: 3, name: service.title, item: pageUrl },
              ],
            },
          ],
        }}
      />

      <PageHero
        breadcrumbs={[{ href: "/services", label: "Services" }, { label: service.shortTitle }]}
        title={service.seoTitle}
        description={service.intro}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" size="lg">
            Get a free estimate
            <ArrowRight size={18} aria-hidden />
          </Button>
          <Button href="/portfolio" variant="outline-dark" size="lg">
            See our work
          </Button>
        </div>
      </PageHero>

      <section className="py-20 md:py-24">
        <Container width="7xl" className="grid gap-6 md:grid-cols-2">
          <div data-reveal className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary-strong">
              <Icon size={24} strokeWidth={1.8} aria-hidden />
            </span>
            <h2 className="text-2xl font-bold">What we build</h2>
            <ul className="flex flex-col gap-3">
              {service.builds.map((item) => (
                <li key={item} className="flex gap-2.5 text-base text-slate-800">
                  <Check size={18} strokeWidth={2.5} aria-hidden className="mt-1 shrink-0 text-primary-strong" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-secondary">
              <Check size={24} strokeWidth={2} aria-hidden />
            </span>
            <h2 className="text-2xl font-bold">What you get</h2>
            <ul className="flex flex-col gap-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-2.5 text-base text-slate-800">
                  <Check size={18} strokeWidth={2.5} aria-hidden className="mt-1 shrink-0 text-secondary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-white py-20 md:py-24">
        <Container width="7xl" className="flex flex-col gap-10">
          <SectionHeading eyebrow="Process" title="How we deliver it" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.step} className="flex flex-col gap-2 border-t-2 border-primary pt-5">
                <span className="font-display text-sm font-semibold text-primary-strong">{step.step}</span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container width="4xl" className="flex flex-col gap-8">
          <SectionHeading eyebrow="FAQ" title={`${service.shortTitle}: common questions`} />
          <Faq items={serviceFaqs} />
        </Container>
      </section>

      <section className="pb-4">
        <Container width="7xl" className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold">Related services</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/services/${item.slug}`}
                  className="flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
                >
                  <span className="font-display text-lg font-semibold">{item.title}</span>
                  <span className="text-[15px] text-muted-foreground">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
