import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info } from "lucide-react";
import { Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Accordion } from "@/components/ui/Accordion";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { PageHeader } from "@/components/sections/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { SERVICES, getServiceBySlug } from "@/data/services";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: service.title,
          description: service.summary,
          path: `/services/${service.slug}`,
        })}
      />
      {service.faqs.length > 0 ? (
        <JsonLd data={buildFaqSchema(service.faqs)} />
      ) : null}

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        eyebrow={service.category}
        title={service.title}
        description={service.heroSubtitle}
      >
        <div className="flex flex-wrap gap-3.5">
          <ButtonLink href={`/contact?service=${encodeURIComponent(service.title)}`} variant="primary" size="lg">
            Discuss {service.shortTitle} Requirements
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/how-we-work" variant="outline-light" size="lg">
            How Onboarding Works
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Overview & Who Needs It */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <SectionHeading
                eyebrow="Service Overview"
                title={`What ${service.title.toLowerCase()} involves`}
              />
              {service.overview.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="text-[15.5px] leading-[1.75] text-body"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-6 flex items-start gap-3 rounded-[6px] border border-axon-blue/25 bg-axon-blue-soft/60 p-4 text-[13.5px] leading-relaxed text-navy-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-axon-blue" aria-hidden="true" />
                <span>{service.jurisdictionNote}</span>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-[8px] border border-line bg-surface p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-[5px] bg-white text-axon-blue shadow-sm">
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-lg font-bold text-navy-900">
                  Who This Service Suits Best
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.whoNeedsIt.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed text-body"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-axon-green-dark"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Deliverables & Benefits */}
      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Scope & Output"
                title="What Axon delivers"
                description="Typical deliverables configured around your exact checklists, software and reporting calendar."
              />
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[6px] border border-line bg-white p-4 text-[14px] font-medium text-navy-900"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-axon-green-dark"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[8px] border border-line bg-white p-7">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Key Business Benefits
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed text-body"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-axon-blue"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[8px] border border-line bg-white p-7">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Relevant Software &amp; Tools
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.software.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-[4px] border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-navy-900"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Engagement Approach */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Engagement Approach"
            title="How this service is delivered"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.engagementApproach.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-[6px] border border-line bg-surface-warm p-6"
              >
                <span className="tabular-nums font-display text-sm font-bold text-axon-blue">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-[17px] font-bold text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-body">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Service FAQs */}
      {service.faqs.length > 0 ? (
        <section className="border-t border-line bg-surface py-16 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionHeading
                  eyebrow="Service FAQs"
                  title="Common questions"
                />
              </div>
              <div className="lg:col-span-8">
                <Accordion items={service.faqs} defaultOpenIndex={0} />
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {/* Related Services */}
      {relatedServices.length > 0 ? (
        <section className="border-t border-line py-16 sm:py-20">
          <Container>
            <h2 className="font-display text-xl font-bold text-navy-900">
              Related Capabilities
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group rounded-[6px] border border-line bg-white p-6 transition-colors hover:border-axon-blue/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-[4px] bg-axon-blue-soft text-axon-blue">
                      <ServiceIcon name={rel.iconName} className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-[16px] font-bold text-navy-900 group-hover:text-axon-blue">
                      {rel.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                    {rel.summary}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CtaBand
        title={`Explore how ${service.title.toLowerCase()} could support your team.`}
        primaryLabel="Request a Consultation"
        primaryHref={`/contact?service=${encodeURIComponent(service.title)}`}
      />
    </>
  );
}
