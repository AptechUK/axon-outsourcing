import { Container } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Service (Draft)",
  description: "Draft Terms of Service framework for Axon Outsourcing pending legal review.",
  path: "/legal/terms-of-service",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Service" },
        ]}
        eyebrow="Legal — Draft Pending Counsel Sign-Off"
        title="Terms of Service"
        description="Placeholder website terms awaiting review and approval by Axon Outsourcing's legal advisers prior to public launch."
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-8 text-[15px] leading-relaxed text-body">
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">1. Informational Purpose</h2>
            <p className="mt-2">
              Content published on this website provides general corporate information regarding outsourcing services. Specific deliverables, fees, SLAs and responsibilities are governed solely by signed client engagement letters.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">2. Intellectual Property</h2>
            <p className="mt-2">
              Official branding, logos and editorial materials remain the property of Axon Outsourcing. Third-party software trademarks referenced on the site remain the property of their respective owners.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">3. Governing Law &amp; Liability</h2>
            <p className="mt-2">
              [Insert approved governing law, jurisdiction clauses, limitation of liability and contact email.]
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
