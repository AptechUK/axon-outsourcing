import { ArrowRight, BookOpen, Globe2, ShieldCheck, Users } from "lucide-react";
import { Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/sections/PageHeader";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Careers",
  description:
    "Explore career opportunities, international accounting exposure and professional development at Axon Outsourcing.",
  path: "/careers",
});

const CAREER_PILLARS = [
  {
    icon: Globe2,
    title: "International Accounting Exposure",
    description:
      "Work alongside practices and finance teams serving the United Kingdom, Ireland, North America, Australia, Europe and the Middle East.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Build practical mastery across modern cloud accounting platforms, tax preparation workflows and structured quality standards.",
  },
  {
    icon: Users,
    title: "Collaborative Team Environment",
    description:
      "Structured mentoring, senior accounting oversight and clear career progression inside dedicated delivery teams.",
  },
  {
    icon: ShieldCheck,
    title: "Professional Standards",
    description:
      "Operate within an organisation committed to confidentiality, documentation discipline and high-trust client service.",
  },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Careers" },
        ]}
        eyebrow="Careers at Axon"
        title="Build an international career in accounting, tax and finance."
        description="Join a professional-services environment where qualified accountants, tax specialists and payroll professionals develop cross-border expertise."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Working at Axon"
            title="A workplace designed for technical growth and accountability."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CAREER_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[6px] border border-line bg-surface-warm p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-white text-axon-blue shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-[17px] font-bold text-navy-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-body">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Current Vacancies — strictly NO invented job postings */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl rounded-[8px] border border-line bg-white p-8 text-center sm:p-12">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-axon-blue">
              Current Vacancies
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Live openings are published upon HR confirmation.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-body">
              To ensure accuracy, Axon does not list speculative or outdated
              vacancies. If you are an accounting, bookkeeping, tax, payroll or
              audit professional interested in international practice experience,
              we welcome general expressions of interest.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <ButtonLink href="/contact" variant="primary" size="md">
                Submit an Expression of Interest
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/about" variant="outline-dark" size="md">
                Learn About Our Team
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
