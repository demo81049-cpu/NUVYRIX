import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/shared/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Contact — Get a Free Project Estimate",
  description:
    "Contact NUVYRIX TECHNOLOGIES in Kolkata for a free estimate on a web application, CRM dashboard, mobile app, e-commerce store or business website.",
  path: "/contact",
});

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: siteConfig.phoneDisplay,
    href: siteConfig.phoneHref,
  },
  {
    icon: MapPin,
    label: "Location",
    value: `${siteConfig.city}, ${siteConfig.region}, ${siteConfig.country}`,
  },
  {
    icon: Clock,
    label: "Typical reply",
    value: "Within 1–2 business days",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Contact" }]}
        title="Tell us what you're building"
        description="Share a few details and we'll reply with next steps and a free estimate. Prefer email, a call or WhatsApp? Reach us anytime."
      />

      <section className="py-20 md:py-24">
        <Container width="7xl" className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal className="flex flex-col gap-6">
            <h2 className="text-3xl font-bold">Talk to our team</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Web applications, CRMs and dashboards, mobile apps, online stores,
              websites or ongoing support — tell us the problem and we&apos;ll
              suggest the simplest software that solves it.
            </p>
            <ul className="flex flex-col gap-3">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const body = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-strong">
                      <Icon size={20} aria-hidden />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm text-muted-foreground">{channel.label}</span>
                      <span className="font-semibold text-foreground">{channel.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={channel.label}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
                        {body}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <Button href={siteConfig.whatsappHref} variant="secondary" size="lg" className="self-start">
              Chat on WhatsApp
            </Button>
          </div>

          <div data-reveal>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
