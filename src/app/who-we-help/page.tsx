import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container, JsonLd } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { SEGMENTS } from "@/data/segments";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Who We Help",
  description:
    "Discover how Axon Outsourcing supports accounting practices, CPA and CA firms, SMEs and growing businesses, and multi-entity enterprises.",
  path: "/who-we-help",
});

export default function WhoWeHelpPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Who We Help", path: "/who-we-help" },
        ])}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Who We Help" },
        ]}
        eyebrow="Who We Help"
        title="Outsourcing models structured around how your organisation actually works."
        description="Managing partners, practice owners, finance directors and CFOs require different forms of support. Explore tailored engagement approaches for your sector."
      />

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {SEGMENTS.map((segment, idx) => {
              const barColor =
                idx === 0
                  ? "border-t-axon-blue"
                  : idx === 1
                  ? "border-t-axon-green"
                  : idx === 2
                  ? "border-t-navy-900"
                  : "border-t-axon-yellow-deep";
              return (
                <article
                  key={segment.slug}
                  className={`flex flex-col justify-between rounded-[8px] border border-line border-t-[4px] ${barColor} bg-white p-8`}
                >
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {segment.eyebrow}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-navy-900">
                      {segment.title}
                    </h2>
                    <p className="mt-2 text-[15.5px] font-medium text-axon-blue">
                      {segment.tagline}
                    </p>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-body">
                      {segment.heroLead}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                      {segment.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-[14px] text-ink"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-axon-green-dark" aria-hidden="true" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <Link
                      href={`/who-we-help/${segment.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-navy-900 hover:text-axon-blue"
                    >
                      Explore {segment.title} solutions
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
