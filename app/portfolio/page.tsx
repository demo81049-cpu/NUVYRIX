import { FinalCTA } from "@/components/home/FinalCTA";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { createPageMetadata } from "@/lib/seo";
import { projects, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Portfolio — Web Apps, E-commerce & Mobile Apps We Built",
  description:
    "Live products built by NUVYRIX TECHNOLOGIES: BringBasket, cirKle Market, Vnoras and PayKash — e-commerce platforms, B2B marketplaces, websites and mobile apps.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "NUVYRIX portfolio",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              name: project.title,
              description: project.summary,
              url: project.url,
              creator: { "@id": `${siteConfig.url}/#organization` },
            },
          })),
        }}
      />

      <PageHero
        breadcrumbs={[{ label: "Work" }]}
        title="Products live in the market today"
        description="E-commerce platforms, B2B marketplaces, websites and mobile apps we designed, built and shipped for real businesses."
      >
        <ul className="flex flex-wrap gap-2.5 text-sm text-slate-200">
          {projects.map((project) => (
            <li
              key={project.slug}
              className="rounded-full border border-white/20 px-4 py-2"
            >
              {project.title} · {project.category}
            </li>
          ))}
        </ul>
      </PageHero>

      <section aria-label="Projects" className="py-20 md:py-24">
        <Container width="7xl">
          <div data-stagger className="grid gap-6 md:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} priority={i < 2} />
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
