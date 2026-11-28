import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { PaymentForm } from "@/components/shared/PaymentForm";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Make a Payment",
  description: `Make a secure payment to ${siteConfig.fullName} via Razorpay.`,
  path: "/payment",
  noIndex: true,
});

const steps = [
  "Enter the amount in INR and what the payment is for.",
  "A secure Razorpay order is created on our server.",
  "Pay in Razorpay's checkout. We verify the payment and email you a receipt.",
];

export default function PaymentPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Payment" }]}
        title="Pay securely"
        description="Pay an invoice or project milestone online. Checkout is handled by Razorpay — UPI, cards, net banking and wallets."
      />

      <section className="py-20 md:py-24">
        <Container width="7xl" className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div data-reveal className="flex flex-col gap-6">
            <h2 className="text-3xl font-bold">How it works</h2>
            <ol className="flex flex-col gap-3">
              {steps.map((step, i) => (
                <li key={step} className="flex gap-4 rounded-2xl border border-border bg-card p-5 text-slate-800">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft font-display text-sm font-semibold text-primary-strong">
                    {i + 1}
                  </span>
                  <span className="pt-1 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <p className="text-sm text-muted-foreground">
              Questions? Email{" "}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary-strong hover:underline">
                {siteConfig.email}
              </a>{" "}
              or call{" "}
              <a href={siteConfig.phoneHref} className="font-semibold text-primary-strong hover:underline">
                {siteConfig.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <div data-reveal>
            <PaymentForm />
          </div>
        </Container>
      </section>
    </>
  );
}
