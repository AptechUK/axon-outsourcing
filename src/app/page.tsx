import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  FileCheck2,
  Globe2,
  KeyRound,
  Linkedin,
  Lock,
  MonitorCheck,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Accordion } from "@/components/ui/Accordion";
import { HomeHero } from "@/components/sections/HomeHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { SERVICES } from "@/data/services";
import { SEGMENTS } from "@/data/segments";
import {
  COMPARISON_ROWS,
  HOME_FAQS,
  LEADERSHIP_PROFILES,
  WORKFLOW_STAGES,
} from "@/data/company";
import {
  CERTIFICATIONS_AND_STANDARDS,
  SITE_CONFIG,
  SOFTWARE_ECOSYSTEM,
} from "@/data/site-config";
import { INSIGHTS } from "@/data/insights";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Global Accounting, Tax, Bookkeeping & Payroll Outsourcing",
  description:
    "Axon Outsourcing partners with accounting practices, CPA & CA firms, SMEs and enterprises across the UK, Ireland, US, Canada, Australia, Europe and the Middle East.",
  path: "/",
});

const TRUST_PILLARS = [
  {
    label: "International Markets",
    value: "UK · IE · US · CA · AU · EU · ME",
    detail: "International clients supported by India delivery operations",
  },
  {
    label: "White-Label Ready",
    value: "Practice-Aligned",
    detail: "Strict discretion supporting CPA & CA firms",
  },
  {
    label: "Software Agnostic",
    value: "Your Existing Stack",
    detail: "Xero, QuickBooks, Sage, IRIS, CCH & Caseware",
  },
  {
    label: "Governance First",
    value: "Confidentiality First",
    detail: "Agreed data-handling and client-access expectations",
  },
];

const SECURITY_CONTROLS = [
  {
    icon: Lock,
    title: "Controlled Work Environments",
    description:
      "Agree approved working environments, tools and file-handling methods with each client before delivery begins.",
  },
  {
    icon: KeyRound,
    title: "Role-Based Access Control",
    description:
      "Define named users and appropriate permissions for the client systems required by each engagement.",
  },
  {
    icon: FileCheck2,
    title: "NDA & Confidentiality Obligations",
    description:
      "Document confidentiality, permitted use and data-handling expectations for each client engagement.",
  },
  {
    icon: MonitorCheck,
    title: "Documented Quality Reviews",
    description:
      "Use agreed checklists, query logs and review stages to support consistent client handovers.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />

      {/* 1. Distinctive Editorial Hero */}
      <HomeHero />

      {/* 2. Verified Capability & Trust Strip (no unverified numerical stats) */}
      <section aria-label="Key capabilities" className="border-b border-line bg-surface">
        <Container className="py-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {TRUST_PILLARS.map((item, idx) => (
              <div
                key={item.label}
                className={
                  idx > 0 ? "lg:border-l lg:border-line lg:pl-7" : undefined
                }
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-axon-blue">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-[17px] font-bold text-navy-900">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[13px] text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Company Introduction — Asymmetric Editorial Split */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="About Axon Outsourcing"
                title="Built like a professional accounting practice, scaled for global demand."
              />
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/about" variant="secondary" size="md">
                  More About Axon
                </ButtonLink>
                <ButtonLink href="/how-we-work" variant="outline-dark" size="md">
                  Our Delivery Model
                </ButtonLink>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <p className="text-[17px] leading-[1.7] text-navy-900">
                Axon Outsourcing combines chartered-accountancy discipline with
                international delivery operations — helping practices and
                businesses manage compliance, reporting and recurring finance
                work without compromising oversight or confidentiality.
              </p>
              <p className="text-[15.5px] leading-[1.75] text-body">
                With established relationships spanning the United Kingdom,
                Ireland, the United States, Canada, Australia, Europe and the
                Middle East, our teams work inside your existing cloud and desktop software as a
                dependable, white-label extension of your organisation.
              </p>

              {/* Editorial operational model summary */}
              <div className="mt-8 grid gap-4 border-t border-line pt-7 sm:grid-cols-3">
                <div>
                  <p className="font-display text-sm font-bold text-navy-900">
                    Client-Side Proximity
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                    International business hubs supporting seamless stakeholder
                    alignment across time zones.
                  </p>
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-navy-900">
                    Structured India Delivery
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                    Dedicated operations in New Delhi and Mumbai running
                    documented quality workflows.
                  </p>
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-navy-900">
                    One Trusted Relationship
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                    Consolidate bookkeeping, tax, payroll, VAT and year-end
                    under a single partner.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Services Architecture — Clean 10-Service Catalogue */}
      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Ten specialised outsourcing services under one accountable roof."
              description="Every engagement is scoped cleanly to your software, templates and jurisdiction requirements."
            />
            <ButtonLink href="/services" variant="outline-dark" size="md" className="shrink-0">
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-[6px] border border-line bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-axon-blue/50 hover:shadow-[0_14px_30px_-18px_rgba(11,26,46,0.2)]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-axon-blue-soft text-axon-blue transition-colors group-hover:bg-axon-blue group-hover:text-white">
                    <ServiceIcon name={service.iconName} className="h-[18px] w-[18px]" />
                  </div>
                  <h3 className="mt-4 font-display text-[15.5px] font-bold leading-snug text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {service.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-axon-blue transition-colors group-hover:text-axon-green-dark">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Who We Help — Four Distinct Audiences */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Who We Help"
            title="Tailored operating models for practices, businesses and global finance teams."
            description="Managing partners, practice owners and CFOs face different pressures. Our delivery structure adapts to each."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SEGMENTS.map((segment, idx) => {
              const accentClass =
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
                  className={`flex flex-col justify-between rounded-[6px] border border-line border-t-[3px] ${accentClass} bg-white p-7 transition-shadow hover:shadow-[0_16px_34px_-22px_rgba(11,26,46,0.22)] sm:p-8`}
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {segment.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-[22px] font-bold text-navy-900">
                      {segment.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-body">
                      {segment.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-line pt-5">
                      {segment.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-axon-green-dark"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/who-we-help/${segment.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-axon-blue hover:text-axon-blue-dark"
                    >
                      Solutions for {segment.title}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. Why Axon — Strategic Comparison Table */}
      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why Axon"
            title="How structured outsourcing compares with traditional alternatives."
            description="When outsourcing is designed around qualified oversight and documented processes, it delivers consistency rather than compromise."
          />

          <div className="mt-10 overflow-x-auto rounded-[8px] border border-line bg-white shadow-[0_12px_32px_-20px_rgba(11,26,46,0.14)]">
            <table className="w-full min-w-[700px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-line bg-surface-warm">
                  <th scope="col" className="px-6 py-4 font-display text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    Decision Factor
                  </th>
                  <th scope="col" className="px-6 py-4 font-display text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    In-House Hire
                  </th>
                  <th scope="col" className="px-6 py-4 font-display text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    Generic Offshore Vendor
                  </th>
                  <th scope="col" className="bg-navy-900 px-6 py-4 font-display text-xs font-semibold uppercase tracking-[0.12em] text-axon-yellow">
                    Axon Outsourcing
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <th scope="row" className="px-6 py-4 font-semibold text-navy-900">
                      {row.dimension}
                    </th>
                    <td className="px-6 py-4 text-body">{row.inHouse}</td>
                    <td className="px-6 py-4 text-body">{row.genericVendor}</td>
                    <td className="bg-axon-green-soft/45 px-6 py-4 font-medium text-navy-900">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-axon-green-dark" aria-hidden="true" />
                        <span>{row.axon}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 7. How We Work — Clear 6-Stage Onboarding & Delivery Journey */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="How We Work"
              title="A disciplined six-stage path from consultation to steady delivery."
              description="Transparency, clear deliverables and structured handovers eliminate the usual friction of cross-border onboarding."
            />
            <ButtonLink href="/how-we-work" variant="outline-dark" size="md" className="shrink-0">
              Full Methodology
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_STAGES.map((stage) => (
              <div key={stage.step} className="relative border-t-2 border-line pt-6">
                <div className="flex items-center justify-between">
                  <span className="tabular-nums font-display text-sm font-bold text-axon-blue">
                    {stage.step}
                  </span>
                  <span className="rounded-[3px] bg-surface px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    {stage.deliverable}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[18px] font-bold text-navy-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-body">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. Technology & Accounting Software Expertise */}
      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Technology Ecosystem"
                title="Integrated directly into the software you already trust."
                description="No forced platform migration. Our teams operate securely inside client-nominated cloud and desktop suites across bookkeeping, accounts production, tax and payroll."
              />
              <p className="mt-5 text-xs leading-relaxed text-muted">
                Platform trademarks remain the property of their respective owners.
                Specific software scope is confirmed during engagement onboarding.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {SOFTWARE_ECOSYSTEM.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[6px] border border-line bg-white p-6"
                >
                  <h3 className="font-display text-[16px] font-bold text-navy-900">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-muted">{group.note}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-[4px] border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-navy-900"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 9. Security, Compliance & Quality Assurance (Dark Architectural Panel) */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <div className="bg-ledger-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                tone="dark"
                eyebrow="Security & Compliance"
                title="Confidentiality and operational controls built into every workflow."
                description="Financial data carries fiduciary weight. We structure people, processes and IT access so prospective partners can conduct rigorous security due diligence before engagement."
              />
              <ul className="mt-7 space-y-2.5 text-sm text-slate-300">
                {CERTIFICATIONS_AND_STANDARDS.slice(0, 3).map((cert) => (
                  <li key={cert.id} className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-axon-green" aria-hidden="true" />
                    <span>
                      <strong className="text-white">{cert.title}</strong> —{" "}
                      {cert.status === "pending-approval"
                        ? "edition & certificate details confirmed during due diligence"
                        : "aligned policies and safeguards"}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/security-compliance" variant="outline-light" size="md">
                  Security &amp; Compliance Overview
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {SECURITY_CONTROLS.map((control) => {
                const Icon = control.icon;
                return (
                  <div
                    key={control.title}
                    className="rounded-[6px] border border-white/12 bg-white/[0.04] p-6"
                  >
                    <Icon className="h-5 w-5 text-axon-blue" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-[16px] font-semibold text-white">
                      {control.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-300">
                      {control.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 10. Leadership profiles */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Leadership"
            title="Guided by qualified chartered accounting leadership."
            description="Direct senior accountability supporting long-term client relationships and delivery standards."
          />

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {LEADERSHIP_PROFILES.map((leader) => (
              <article
                key={leader.id}
                className="flex flex-col rounded-[6px] border border-line bg-surface-warm p-7"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-line-strong bg-white">
                    {leader.photoPath ? (
                      <Image
                        src={leader.photoPath}
                        alt={`${leader.name} — ${leader.role}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-axon-blue" aria-hidden="true">
                        <UserRound className="h-7 w-7" strokeWidth={1.6} />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {leader.name}
                    </h3>
                    <p className="text-[13px] font-semibold text-axon-blue">
                      {leader.role}
                    </p>
                    {leader.credentials ? (
                      <p className="text-xs text-muted">{leader.credentials}</p>
                    ) : null}
                  </div>
                </div>
                <p className="mt-5 text-[14.5px] leading-relaxed text-body">
                  {leader.bio}
                </p>
                {leader.linkedInUrl ? (
                  <a
                    href={leader.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${leader.name} on LinkedIn`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-axon-blue transition-colors hover:text-axon-green-dark"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn profile
                  </a>
                ) : null}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {leader.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-[3px] border border-line bg-white px-2.5 py-1 text-[12px] text-muted"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {SITE_CONFIG.publishFlags.showVerificationNotesInDev ? (
            <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-muted">
              Note for review: Leadership portraits and profile links are included. Unverified
              credentials, client references and operational metrics remain tracked in{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px]">
                CONTENT_VERIFICATION.md
              </code>
              .
            </p>
          ) : null}
        </Container>
      </section>

      {/* 11. Client References / Case Studies Governance Notice (zero fake quotes!) */}
      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-8 rounded-[8px] border border-line bg-white p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-axon-green-dark">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                Client Confidentiality &amp; References
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-navy-900 sm:text-[1.75rem]">
                Discretion first — verifiable references available during due diligence.
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-body">
                Because many accounting practices engage Axon under white-label
                confidentiality agreements, we do not publish unauthorised client
                logos or illustrative testimonials. Approved case studies and
                direct reference discussions can be coordinated confidentially
                during your consultation.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <ButtonLink href="/contact" variant="primary" size="md">
                Request a Confidential Call
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* 12. Featured Insights */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Insights"
              title="Practical perspectives on outsourcing, governance and practice operations."
            />
            <ButtonLink href="/insights" variant="outline-dark" size="md" className="shrink-0">
              All Insights
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {INSIGHTS.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex flex-col justify-between rounded-[6px] border border-line bg-white p-6 transition-all hover:border-axon-blue/40 hover:shadow-[0_14px_30px_-20px_rgba(11,26,46,0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span className="font-semibold text-axon-blue">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[17px] font-bold leading-snug text-navy-900 group-hover:text-axon-blue">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-body">
                    {article.excerpt}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-navy-900 group-hover:text-axon-blue">
                  Read article
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 13. Frequently Asked Questions */}
      <section className="border-t border-line bg-surface py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Frequently Asked Questions"
                title="Clear answers before you begin."
                description="Have a specific security, software or jurisdiction question? Our team will gladly walk through it directly."
              />
              <div className="mt-6">
                <ButtonLink href="/contact" variant="outline-dark" size="sm">
                  Ask Our Team
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={HOME_FAQS} defaultOpenIndex={0} />
            </div>
          </div>
        </Container>
      </section>

      {/* 14. Strong Final Consultation CTA */}
      <CtaBand />
    </>
  );
}
