import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/site";

/** Cards for every service, each linking to its own page. */
export function ServicesGrid() {
  return (
    <ul
      data-stagger
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col gap-3.5 rounded-2xl border border-border bg-card p-7 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_40px_-24px_rgba(37,99,235,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary-strong transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                <Icon size={24} strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <p className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3.5 text-[13px] text-slate-700">
                {service.points.join(" · ")}
                <ArrowRight
                  size={16}
                  aria-hidden
                  className="shrink-0 text-primary-strong transition-transform group-hover:translate-x-0.5"
                />
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
