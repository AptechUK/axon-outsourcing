import {
  FileCheck2,
  KeyRound,
  Lock,
  MonitorCheck,
  Server,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { CERTIFICATIONS_AND_STANDARDS } from "@/data/site-config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Security & Compliance",
  description:
    "How Axon Outsourcing approaches information security, data confidentiality, access management, quality assurance and operational controls.",
  path: "/security-compliance",
});

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: "Data Confidentiality & NDAs",
    description:
      "Formal non-disclosure obligations bind staff and client engagements prior to any file access. Clear white-label boundaries prevent unauthorised client contact or disclosure.",
  },
  {
    icon: KeyRound,
    title: "Access Management",
    description:
      "Role-based, least-privilege permissions inside client-owned software subscriptions ensure individual accountability and rapid access revocation when roles change.",
  },
  {
    icon: Server,
    title: "Controlled Infrastructure",
    description:
      "Delivery workflows operate inside managed, restricted environments with network safeguards designed to protect sensitive financial and payroll records.",
  },
  {
    icon: MonitorCheck,
    title: "Quality Assurance Layers",
    description:
      "Structured checklists, variance checks and internal review sign-offs reduce rework and ensure deliverables arrive consistent and audit-ready.",
  },
  {
    icon: UserCheck,
    title: "People & Operational Discipline",
    description:
      "Dedicated onboarding covers confidentiality responsibilities, documented escalation paths and routine security awareness expectations.",
  },
  {
    icon: FileCheck2,
    title: "Traceability & Audit Readiness",
    description:
      "Working papers, query logs and completion checklists preserve clear visibility into who completed work, what was verified and which items remain open.",
  },
];

export default function SecurityCompliancePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Security & Compliance", path: "/security-compliance" },
        ])}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Security & Compliance" },
        ]}
        eyebrow="Security & Governance"
        title="Information security, confidentiality and quality built into operations."
        description="Accounting firms, CFOs and enterprises trust Axon with sensitive financial records. Our approach prioritises disciplined access control, clear accountability and transparent due diligence."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Operational Controls"
            title="Six pillars of our governance framework."
            description="Detailed IT security questionnaire responses and contractual data-processing documentation are provided directly during client due diligence."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[6px] border border-line bg-white p-7"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-axon-blue-soft text-axon-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-[17px] font-bold text-navy-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-body">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Certifications & Standards Register (Strictly transparent status!) */}
      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Standards & Credentials"
            title="Transparency on certifications and compliance status."
            description="Current certificate editions, scope statements and validity dates are supplied upon request during security review. Items marked below require final management confirmation before publication."
          />

          <div className="mt-10 overflow-x-auto rounded-[8px] border border-line bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-line bg-surface-warm text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  <th scope="col" className="px-6 py-4">Standard / Credential</th>
                  <th scope="col" className="px-6 py-4">Category</th>
                  <th scope="col" className="px-6 py-4">Overview</th>
                  <th scope="col" className="px-6 py-4">Launch Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CERTIFICATIONS_AND_STANDARDS.map((item) => (
                  <tr key={item.id}>
                    <th scope="row" className="px-6 py-4 font-display font-bold text-navy-900">
                      {item.title}
                    </th>
                    <td className="px-6 py-4 text-muted">{item.category}</td>
                    <td className="px-6 py-4 text-body">{item.description}</td>
                    <td className="px-6 py-4">
                      {item.status === "verified-public" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-[3px] bg-axon-green-soft px-2.5 py-1 text-xs font-semibold text-axon-green-dark">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Aligned — confirm DPA
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-[3px] border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
                          Confirm current cert
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Security Due Diligence"
        title="Need to complete a security or vendor assessment?"
        description="Contact our team to request current certification documentation, data-handling summaries and technical walkthroughs."
        primaryLabel="Request Security Information"
        primaryHref="/contact"
      />
    </>
  );
}
