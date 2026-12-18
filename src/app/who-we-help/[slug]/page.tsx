import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Accordion } from "@/components/ui/Accordion";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { PageHeader } from "@/components/sections/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { SEGMENTS, getSegmentBySlug } from "@/data/segments";
import { SERVICES } from "@/data/services";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";

export async function generateStaticParams() {
  return SEGMENTS.map((segment) => ({ slug: segment.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const segment = getSegmentBySlug(slug);
  if (!segment) return {};
  return buildPageMetadata({
    title: `Outsourcing for ${segment.title}`,
    description: segment.summary,
    path: `/who-we-help/${segment.slug}`,
  });
}

export default async function SegmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const segment = getSegmentBySlug(slug);
  if (!segment) notFound();

  const relevantServices = SERVICES.filter((s) =>
    segment.relevantServiceSlugs.includes(s.slug)
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Who We Help", path: "/who-we-help" },
          { name: segment.title, path: `/who-we-help/${segment.slug}` },
        ])}
      />
      <JsonLd data={buildFaqSchema(segment.faqs)} />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Who We Help", href: "/who-we-help" },
          { label: segment.title },
        ]}
        eyebrow={segment.eyebrow}
        title={segment.title}
        description={segment.heroLead}
      >
        <div className="flex flex-wrap gap-3.5">
          <ButtonLink href="/contact" variant="primary" size="lg">
            Discuss Your Requirements
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/services" variant="outline-light" size="lg">
            View All Services
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Operational Challenges"
            title={`Pressures faced by ${segment.title.toLowerCase()}`}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {segment.challenges.map((challenge, idx) => (
              <div
                key={challenge.title}
                className="rounded-[6px] border border-line bg-surface-warm p-6"
              >
                <span className="tabular-nums font-display text-xs font-bold uppercase tracking-[0.14em] text-axon-blue">
                  Challenge 0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-[18px] font-bold text-navy-900">
                  {challenge.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-body">
                  {challenge.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="How Axon Helps"
                title="Built for reliability, discretion and scale"
              />
              <div className="mt-8 space-y-5">
                {segment.howAxonHelps.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-[6px] border border-line bg-white p-6"
                  >
                    <h3 className="font-display text-[17px] font-bold text-navy-900">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-body">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[8px] border border-line bg-navy-900 p-7 text-white">
                <h2 className="font-display text-lg font-bold text-white">
                  Recommended Engagement Models
                </h2>
                <ul className="mt-4 space-y-3 text-[14px] text-slate-200">
                  {segment.recommendedModels.map((model) => (
                    <li key={model} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-axon-green"
                        aria-hidden="true"
                      />
                      <span>{model}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[8px] border border-line bg-white p-7">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Expected Business Outcomes
                </h2>
                <ul className="mt-4 space-y-3 text-[14px] text-body">
                  {segment.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-axon-blue"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Relevant Services"
            title="Capabilities most frequently combined"
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relevantServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-[6px] border border-line bg-white p-6 transition-colors hover:border-axon-blue/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-axon-blue-soft text-axon-blue">
                  <ServiceIcon name={service.iconName} className="h-[18px] w-[18px]" />
                </div>
                <h3 className="mt-4 font-display text-[16px] font-bold text-navy-900 group-hover:text-axon-blue">
                  {service.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {service.summary}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="FAQs" title="Common questions" />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={segment.faqs} defaultOpenIndex={0} />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
