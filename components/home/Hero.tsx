import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { projects } from "@/lib/site";

const promises = [
  "Fixed quotes, no surprises",
  "You own the code",
  "Reply within 1–2 business days",
];

export function Hero() {
  return (
    <section className="hero-backdrop bg-ink pb-24 pt-16 text-white md:pb-28 md:pt-24">
      <Container width="7xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col gap-6">
            <p
              data-hero-item
              className="inline-flex items-center gap-2 self-start rounded-full border border-sky-300/30 px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-sky-300"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
              Software development company · Kolkata, India
            </p>
            <h1
              data-hero-item="lcp"
              className="text-balance text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px]"
            >
              Web apps, CRM dashboards and mobile apps — built to run your
              business.
            </h1>
            <p
              data-hero-item="lcp"
              className="max-w-xl text-pretty text-lg leading-relaxed text-slate-300 md:text-[19px]"
            >
              NUVYRIX designs, builds and maintains custom software for
              growing companies in Kolkata, across India and abroad. One team
              from first sketch to launch — and after.
            </p>
            <div data-hero-item className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                Get a project estimate
                <ArrowRight size={18} aria-hidden />
              </Button>
              <Button href="/portfolio" variant="outline-dark" size="lg">
                See our work
              </Button>
            </div>
            <ul
              data-hero-item
              className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-slate-400"
            >
              {promises.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check size={16} strokeWidth={2.5} aria-hidden className="text-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Real products we've shipped */}
          <div data-hero-item className="grid grid-cols-2 gap-4">
            {projects.map((project, i) => (
              <a
                key={project.slug}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group overflow-hidden rounded-2xl border border-white/10 bg-ink-2/90 shadow-[0_24px_60px_-30px_rgba(37,99,235,0.6)] backdrop-blur transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-sky-300/40 ${i % 2 === 1 ? "lg:relative lg:top-6" : ""}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    {project.category}
                  </span>
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    priority={i < 2}
                    className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 50vw, 300px"
                  />
                </div>
                <div className="flex flex-col gap-0.5 p-4">
                  <span className="font-display text-base font-semibold text-white">
                    {project.title}
                  </span>
                  <span className="text-xs text-slate-400">
                    {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
