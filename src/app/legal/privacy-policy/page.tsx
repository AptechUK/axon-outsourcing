import { Container } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy (Draft)",
  description: "Draft Privacy Policy framework for Axon Outsourcing pending legal review.",
  path: "/legal/privacy-policy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        eyebrow="Legal — Draft Pending Counsel Sign-Off"
        title="Privacy Policy"
        description="This placeholder document outlines standard sections required for UK GDPR, EU GDPR and international data-protection compliance. Replace with legal-approved text before production launch."
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-8 text-[15px] leading-relaxed text-body">
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">1. Data Controller Details</h2>
            <p className="mt-2">
              [Insert approved legal entity names, registered addresses, registration numbers and Data Protection Officer / privacy contact email.]
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">2. Information We Collect</h2>
            <p className="mt-2">
              When you submit a business enquiry or subscribe to Insights, we may collect your name, work email, company name, telephone number, country, service interest and message content.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">3. Legal Basis &amp; Purpose</h2>
            <p className="mt-2">
              Enquiry details are processed strictly to respond to your request, scope prospective engagements and administer ongoing business communication.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">4. International Transfers &amp; Retention</h2>
            <p className="mt-2">
              [Insert approved Standard Contractual Clauses (SCCs) / UK IDTA summary, retention schedules and sub-processor disclosures.]
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">5. Your Rights</h2>
            <p className="mt-2">
              Individuals may request access, rectification, erasure or restriction of their personal data in accordance with applicable data-protection law.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
