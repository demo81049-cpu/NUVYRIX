import { LegalPage } from "@/components/shared/LegalPage";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Refund & Cancellation Policy",
  description: `Refund and cancellation terms for payments made to ${siteConfig.fullName}.`,
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      description={`How refunds and cancellations work for payments made to ${siteConfig.fullName}.`}
      updated="November 2026"
      sections={[
        {
          heading: "What payments are for",
          paragraphs: [
            "Payments made on this website are for software development services — project milestones, invoices or support plans — agreed with you in a written proposal. We do not sell physical goods, so there is no shipping or delivery of products.",
          ],
        },
        {
          heading: "Cancelling a project",
          paragraphs: [
            "You can cancel a project at any time by email. Work already completed up to the cancellation date is billable, and we hand over that work to you. Any amount paid in advance for work not yet started is refunded, unless your proposal says otherwise.",
          ],
        },
        {
          heading: "Payments made in error",
          paragraphs: [
            "If you were charged twice, paid the wrong amount, or paid by mistake, contact us with your Razorpay payment ID and we will refund the incorrect amount.",
          ],
        },
        {
          heading: "How refunds are paid",
          paragraphs: [
            "Approved refunds are made to the original payment method through Razorpay. Once we start a refund, banks usually take 5–7 working days to credit it to your account.",
          ],
        },
        {
          heading: "How to request a refund",
          paragraphs: [
            `Email ${siteConfig.email} or call ${siteConfig.phoneDisplay} with your name, payment ID, amount and the reason for the request. We confirm receipt and reply with a decision.`,
          ],
        },
      ]}
    />
  );
}
