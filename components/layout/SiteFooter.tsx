import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { services, siteConfig } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 md:pt-20 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5 self-start">
              <span className="relative flex h-10 w-10 overflow-hidden rounded-[10px] bg-black ring-1 ring-white/15">
                <Image
                  src="/logo.png"
                  alt=""
                  width={40}
                  height={40}
                  className="scale-[1.45] object-cover object-top"
                />
              </span>
              <span className="font-display text-lg font-bold tracking-[0.06em] text-white">
                {siteConfig.fullName}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed">
              Software development company in {siteConfig.city},{" "}
              {siteConfig.region}. Web applications, CRMs, dashboards, mobile
              apps and websites.
            </p>
            <address className="flex flex-col gap-2 text-sm not-italic">
              <span className="flex items-center gap-2">
                <MapPin size={16} aria-hidden className="text-slate-400" />
                {siteConfig.city}, {siteConfig.region}, {siteConfig.country}
              </span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail size={16} aria-hidden className="text-slate-400" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone size={16} aria-hidden className="text-slate-400" />
                {siteConfig.phoneDisplay}
              </a>
            </address>
          </div>

          <nav aria-label="Services" className="flex flex-col gap-2.5 text-sm">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
              Services
            </p>
            {services.slice(0, 6).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="hover:text-white"
              >
                {service.shortTitle}
              </Link>
            ))}
            <Link href="/services" className="font-semibold text-white hover:underline">
              All services
            </Link>
          </nav>

          <nav aria-label="Company" className="flex flex-col gap-2.5 text-sm">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
              Company
            </p>
            <Link href="/portfolio" className="hover:text-white">
              Our work
            </Link>
            <Link href="/about" className="hover:text-white">
              About
            </Link>
            <Link href="/kolkata-web-development" className="hover:text-white">
              Software development in Kolkata
            </Link>
            <Link href="/payment" className="hover:text-white">
              Make a payment
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </nav>

          <div className="flex flex-col gap-2.5 text-sm">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
              We serve
            </p>
            <span>Kolkata</span>
            <span>West Bengal</span>
            <span>Clients across India</span>
            <span>International clients</span>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 font-semibold text-white hover:underline"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-slate-400 sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.fullName}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
            <Link href="/refund-policy" className="hover:text-white">
              Refund &amp; Cancellation
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
