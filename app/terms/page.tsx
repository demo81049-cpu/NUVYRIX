import { LegalPage } from "@/components/shared/LegalPage";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Terms of Service",
  description: `Terms for using nuvyrix.online and working with ${siteConfig.fullName}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      description={`The terms that apply when you use this website or work with ${siteConfig.fullName}.`}
      updated="November 2026"
      sections={[
        {
          heading: "About these terms",
          paragraphs: [
            `These terms apply to your use of ${siteConfig.url} and to services provided by ${siteConfig.fullName}. By using the website or making a payment, you agree to them.`,
          ],
        },
        {
          heading: "Proposals and projects",
          paragraphs: [
            "Each project is agreed in a written proposal or quote that sets out the scope, deliverables, timeline and price. If anything in a proposal differs from these terms, the proposal applies to that project.",
            "Work outside the agreed scope is quoted separately before it starts.",
          ],
        },
        {
          heading: "Payments",
          paragraphs: [
            "Payments are made in Indian Rupees (INR) as set out in your proposal, usually by milestone. Online payments are processed securely by Razorpay. A payment is confirmed once Razorpay has captured it and we have verified it.",
          ],
        },
        {
          heading: "Ownership of work",
          paragraphs: [
            "Once a project has been paid for in full, the source code, designs and project accounts we created for you belong to you. Third-party tools, libraries and services remain subject to their own licences.",
          ],
        },
        {
          heading: "Your responsibilities",
          list: [
            "Provide accurate information, content and timely feedback.",
            "Make sure any content, logos or data you give us can be used lawfully.",
            "Keep your account passwords and access keys secure.",
          ],
        },
        {
          heading: "Website content",
          paragraphs: [
            "The content on this website is for general information. We work to keep it accurate but do not guarantee it is complete or current. Links to live client products are provided for reference.",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            "To the extent permitted by law, our total liability for any claim relating to a project is limited to the amount you paid us for that project. We are not liable for indirect or consequential losses.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            `These terms are governed by the laws of India. Courts in ${siteConfig.city}, ${siteConfig.region} have jurisdiction over any dispute.`,
          ],
        },
        {
          heading: "Contact",
          paragraphs: [`Questions about these terms: ${siteConfig.email} or ${siteConfig.phoneDisplay}.`],
        },
      ]}
    />
  );
}
