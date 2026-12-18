import { Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServicesFilterGrid } from "@/components/sections/ServicesFilterGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { SOFTWARE_ECOSYSTEM } from "@/data/site-config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Accounting & Finance Outsourcing Services",
  description:
    "Explore Axon Outsourcing's ten core capabilities: accounting, bookkeeping, tax, payroll, VAT, year-end accounts, CPA/CA practice support, DAP, audit support and company secretarial services.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        eyebrow="Our Services"
        title="Ten specialised accounting and finance outsourcing capabilities."
        description="Modular services designed to slot cleanly into your existing software, working-paper standards and statutory reporting calendars — delivered on a recurring, project or dedicated-seat basis."
      />

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <ServicesFilterGrid />
        </Container>
      </section>

      <section className="border-t border-line py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Software Compatibility"
            title="Delivered inside your preferred accounting ecosystem."
            description="Every service line aligns with client-nominated software subscriptions to maintain clean data ownership and transparent audit trails."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOFTWARE_ECOSYSTEM.map((group) => (
              <div
                key={group.category}
                className="rounded-[6px] border border-line bg-surface-warm p-5"
              >
                <h3 className="font-display text-[15px] font-bold text-navy-900">
                  {group.category}
                </h3>
                <ul className="mt-3 space-y-1.5 text-[13.5px] text-body">
                  {group.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Not sure which service combination fits your firm best?"
        description="Share your current bottlenecks and software tools — our team will help scope an effective, realistic starting structure."
      />
    </>
  );
}
