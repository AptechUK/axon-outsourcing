import { Container, JsonLd } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { InsightsFilterGrid } from "@/components/sections/InsightsFilterGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Insights",
  description:
    "Editorial guidance from Axon Outsourcing on accounting practice capacity, security governance, cloud bookkeeping workflows and global delivery operations.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights" },
        ]}
        eyebrow="Editorial & Resources"
        title="Insights for accounting practices and modern finance leaders."
        description="Practical perspectives on outsourcing strategy, practice operations, compliance discipline, security due diligence and accounting technology."
      />

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <InsightsFilterGrid />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
