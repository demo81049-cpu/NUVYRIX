import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

type LegalPageProps = {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

/** Shared layout for policy pages: hero, then readable long-form sections. */
export function LegalPage({ title, description, updated, sections }: LegalPageProps) {
  return (
    <>
      <PageHero breadcrumbs={[{ label: title }]} title={title} description={description} />
      <section className="py-16 md:py-20">
        <Container width="4xl">
          <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
          <div className="mt-8 flex flex-col gap-10">
            {sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-3">
                <h2 className="text-2xl font-bold">{section.heading}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}
                {section.list && (
                  <ul className="flex list-disc flex-col gap-2 pl-5 text-base leading-relaxed text-slate-700">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
