import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="py-20 md:py-28">
      <Container width="7xl">
        <div className="grid items-center gap-10 hero-backdrop rounded-3xl bg-ink px-6 py-12 text-white sm:px-10 md:px-12 md:py-16 lg:grid-cols-[1.3fr_1fr]">
          <div data-reveal className="flex flex-col gap-3.5">
            <h2
              id="cta-title"
              className="text-balance text-3xl font-bold leading-[1.15] text-white md:text-[40px]"
            >
              Have a project in mind?
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-slate-300">
              Tell us what you want to build. You get a written scope, timeline
              and fixed quote — free, with no obligation.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
            <Button href="/contact" variant="white" size="lg">
              Get a free project estimate
              <ArrowRight size={18} aria-hidden />
            </Button>
            <Button href={siteConfig.whatsappHref} variant="outline-dark" size="lg">
              <MessageCircle size={18} aria-hidden />
              WhatsApp {siteConfig.phoneDisplay}
            </Button>
            <Button href={`mailto:${siteConfig.email}`} variant="outline-dark" size="lg">
              <Mail size={18} aria-hidden />
              Email us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
