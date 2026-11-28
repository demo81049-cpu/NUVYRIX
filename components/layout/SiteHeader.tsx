"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { navLinks, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.fullName} home`}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setOpen(false)}
        >
          <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-[10px] bg-black ring-1 ring-white/15">
            <Image
              src="/logo.png"
              alt=""
              width={36}
              height={36}
              className="scale-[1.45] object-cover object-top"
              priority
            />
          </span>
          <span className="font-display text-lg font-bold tracking-[0.06em] text-white">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "relative rounded-lg px-3.5 py-2 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring after:absolute after:inset-x-3.5 after:-bottom-[15px] after:h-0.5 after:rounded-full after:transition-colors",
                isActive(link.href)
                  ? "font-semibold text-white after:bg-sky-400"
                  : "text-slate-300 after:bg-transparent hover:text-white",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href="/contact"
            variant="white"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Book a free consultation
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-white/10 px-4 pb-6 pt-2 sm:px-6 md:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center border-b border-white/10 text-base",
                    isActive(link.href)
                      ? "font-semibold text-white"
                      : "text-slate-300",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button
            href="/contact"
            variant="white"
            className="mt-5 w-full"
            onClick={() => setOpen(false)}
          >
            Book a free consultation
          </Button>
        </nav>
      )}
    </header>
  );
}
