import Link from "next/link";
import { Container } from "@/components/layout/Container";

type Crumb = { href?: string; label: string };

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs?: Crumb[];
  children?: React.ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="hero-backdrop bg-ink pb-20 pt-14 text-white md:pb-24 md:pt-20">
      <Container width="7xl" className="flex flex-col gap-5">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-slate-200">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-sky-300">
            {eyebrow}
          </p>
        )}
        <h1
          data-hero-item="lcp"
          className="max-w-4xl text-balance text-4xl font-bold leading-[1.1] text-white md:text-[52px]"
        >
          {title}
        </h1>
        <p
          data-hero-item="lcp"
          className="max-w-3xl text-pretty text-lg leading-relaxed text-slate-300 md:text-[19px]"
        >
          {description}
        </p>
        {children && (
          <div data-hero-item className="pt-2">
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
