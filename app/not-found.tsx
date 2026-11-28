import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { services } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <section className="hero-backdrop bg-ink py-20 text-white md:py-28">
        <Container width="4xl" className="flex flex-col items-start gap-5">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-sky-300">
            Error 404
          </p>
          <h1 className="text-4xl font-bold text-white md:text-5xl">Page not found</h1>
          <p className="max-w-xl text-lg leading-relaxed text-slate-300">
            This page doesn&apos;t exist or has moved. Try one of the links below,
            or head back home.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/" variant="white">
              Back to home
            </Button>
            <Button href="/contact" variant="outline-dark">
              Contact us
            </Button>
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container width="4xl" className="flex flex-col gap-5">
          <h2 className="text-2xl font-bold">Popular services</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 font-semibold transition-colors hover:border-primary/40 hover:text-primary-strong"
                >
                  {service.title}
                  <ArrowRight size={16} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
