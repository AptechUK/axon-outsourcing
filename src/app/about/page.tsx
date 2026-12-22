import Image from "next/image";
import { Globe2, MapPin, ShieldCheck, UserRound, Linkedin } from "lucide-react";
import { Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { CORE_VALUES, LEADERSHIP_PROFILES } from "@/data/company";
import { MARKETS_OVERVIEW, OFFICE_LOCATIONS } from "@/data/site-config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Axon Outsourcing's mission, qualified leadership, international client markets and India-based accounting delivery operations.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        eyebrow="About Axon Outsourcing"
        title="An accounting-led outsourcing organisation built for long-term trust."
        description="Axon combines qualified professional oversight with disciplined India-based delivery centres — supporting accounting practices and finance departments across international markets."
      />

      {/* Introduction & Mission */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <SectionHeading
                eyebrow="Our Story"
                title="Built around technical discipline, confidentiality and steady execution."
              />
              <p className="text-[15.5px] leading-[1.75] text-body">
                Axon Outsourcing was established to bridge a practical gap faced
                by accounting practices and growing finance teams: maintaining
                consistently high compliance and reporting standards while
                managing capacity, recruitment scarcity and rising operating
                costs.
              </p>
              <p className="text-[15.5px] leading-[1.75] text-body">
                Public corporate records trace formal incorporation of Axon
                Outsourcing Private Limited in India to April 2010, expanding to
                support UK, Irish and wider international accounting practices.
                Today, the organisation operates with client-facing hubs and
                dedicated production centres in New Delhi and Mumbai.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-[6px] border border-line border-l-[3px] border-l-axon-blue bg-surface p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-axon-blue">
                  Mission (Draft — Pending Sign-Off)
                </p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-navy-900">
                  To serve as a dependable, discreet global extension for
                  accounting practices and finance teams — combining technical
                  rigour, process reliability and long-term partnership.
                </p>
              </div>
              <div className="rounded-[6px] border border-line border-l-[3px] border-l-axon-green bg-surface p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-axon-green-dark">
                  Vision (Draft — Pending Sign-Off)
                </p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-navy-900">
                  To be recognised internationally for setting high standards in
                  accounting outsourcing governance, talent quality and client
                  outcomes.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="How We Think"
            title="Values that shape every client file."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="rounded-[6px] border border-line bg-white p-6"
              >
                <span className="tabular-nums font-display text-xs font-bold text-axon-blue">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-[17px] font-bold text-navy-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-body">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Senior stewardship and accountability."
            description="Meet the people providing leadership and direction across Axon Outsourcing."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {LEADERSHIP_PROFILES.map((leader) => (
              <article
                key={leader.id}
                className="rounded-[8px] border border-line bg-surface-warm p-7"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-line-strong bg-white">
                    {leader.photoPath ? (
                      <Image src={leader.photoPath} alt={`${leader.name} — ${leader.role}`} fill sizes="80px" className="object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-axon-blue">
                        <UserRound className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-navy-900">
                      {leader.name}
                    </h3>
                    <p className="text-sm font-semibold text-axon-blue">
                      {leader.role}
                    </p>
                    {leader.credentials ? <p className="text-xs text-muted">{leader.credentials}</p> : null}
                  </div>
                </div>
                <p className="mt-5 text-[14.5px] leading-relaxed text-body">
                  {leader.bio}
                </p>
                {leader.linkedInUrl ? (
                  <a href={leader.linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label={`${leader.name} on LinkedIn`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-axon-blue transition-colors hover:text-axon-green-dark">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn profile
                  </a>
                ) : null}
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                    Leadership Focus
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {leader.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-[3px] border border-line bg-white px-2.5 py-1 text-xs text-navy-900"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Global Presence & Delivery Infrastructure */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Global Presence"
            title="International client markets backed by structured India delivery operations."
            description="All office street addresses and regional telephone numbers below are flagged for final management confirmation in CONTENT_VERIFICATION.md."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MARKETS_OVERVIEW.map((market) => (
              <div
                key={market.code}
                className="rounded-[6px] border border-line bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-navy-900">
                    {market.name}
                  </span>
                  <span className="rounded-[3px] bg-axon-blue-soft px-2 py-0.5 text-xs font-bold text-axon-blue">
                    {market.code}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-axon-green-dark">
                  {market.role}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-body">
                  {market.focus}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {OFFICE_LOCATIONS.map((office) => (
              <div
                key={office.id}
                className="rounded-[6px] border border-line bg-white p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-axon-blue">
                      {office.role === "Delivery Centre" ? (
                        <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {office.role}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-navy-900">
                      {office.cityCountry}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-[3px] border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-900">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Pending confirmation
                  </span>
                </div>
                <p className="mt-3 text-sm text-body">{office.address}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
