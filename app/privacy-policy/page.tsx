import { LegalPage } from "@/components/shared/LegalPage";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.fullName} collects, uses and protects information submitted through nuvyrix.online.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description={`How ${siteConfig.fullName} handles the information you share with us through this website.`}
      updated="November 2026"
      sections={[
        {
          heading: "Who we are",
          paragraphs: [
            `${siteConfig.fullName} ("NUVYRIX", "we", "us") is a software development company based in ${siteConfig.city}, ${siteConfig.region}, ${siteConfig.country}. This policy explains what information we receive through ${siteConfig.url} and how we use it.`,
          ],
        },
        {
          heading: "Information we collect",
          list: [
            "Contact form: your name, email address, project type and message.",
            "Payments: the name, email, phone number and payment reason you enter, plus the payment ID, amount and method that Razorpay returns after checkout.",
            "Website analytics: anonymous, aggregated page-view statistics from Vercel Analytics, which does not use cookies.",
          ],
          paragraphs: [
            "We do not ask for or store your card, UPI or bank details. Those are entered directly into Razorpay's secure checkout.",
          ],
        },
        {
          heading: "How we use it",
          list: [
            "To reply to your enquiry and prepare a proposal or estimate.",
            "To confirm and record payments and send you a receipt by email.",
            "To understand which pages are useful and improve the website.",
          ],
          paragraphs: [
            "We do not sell or rent your information, and we do not use it for third-party advertising.",
          ],
        },
        {
          heading: "Where it goes",
          paragraphs: [
            "Contact form submissions and payment notifications are delivered by email to our team and are not saved in a website database. Payments are processed by Razorpay under its own privacy policy. The website is hosted on Vercel.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "We keep enquiry and payment emails for as long as needed to serve you, keep business and tax records, and meet legal obligations, and then delete them.",
          ],
        },
        {
          heading: "Your choices",
          paragraphs: [
            `You can ask us to show, correct or delete the information you have sent us by emailing ${siteConfig.email}. We will reply within a reasonable time.`,
          ],
        },
        {
          heading: "Contact",
          paragraphs: [
            `Questions about this policy: ${siteConfig.email} or ${siteConfig.phoneDisplay}.`,
          ],
        },
      ]}
    />
  );
}
