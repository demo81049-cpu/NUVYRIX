import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";

type FaqItem = { q: string; a: string };

type FaqProps = {
  items: readonly FaqItem[];
  /** Emit FAQPage structured data (only once per page). */
  structuredData?: boolean;
};

export function Faq({ items, structuredData = true }: FaqProps) {
  return (
    <>
      {structuredData && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }}
        />
      )}
      <div className="flex flex-col">
        {items.map((item) => (
          <details
            key={item.q}
            className="group border-b border-border py-2"
          >
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 font-display text-lg font-semibold">
              {item.q}
              <ChevronDown
                size={20}
                aria-hidden
                className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="pb-4 pr-8 text-base leading-relaxed text-muted-foreground">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </>
  );
}
