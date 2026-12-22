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
      "Confidentiality expectations and non-disclosure terms should be documented for each engagement. White-label working arrangements and clear communication boundaries help protect client and end-customer information.",
  },
  {
    icon: KeyRound,
    title: "Access Management",
    description:
      "Client access should be agreed with the client, limited to the systems and information needed for the assigned work, and reviewed when responsibilities change. Access provisioning and removal arrangements are defined during onboarding.",
  },
  {
    icon: Server,
    title: "Controlled Infrastructure",
    description:
      "The appropriate working environment, approved devices, file-transfer methods and storage restrictions should be agreed before delivery begins. Teams should use only the access routes and tools authorised for the engagement.",
  },
  {
    icon: MonitorCheck,
    title: "Quality Assurance Layers",
    description:
      "Agreed checklists, review stages, query logs and handover procedures help maintain consistency. The precise review steps are tailored to the service scope and client requirements.",
  },
  {
    icon: UserCheck,
    title: "People & Operational Discipline",
    description:
      "Engagement onboarding should clarify confidentiality responsibilities, acceptable handling of client information, escalation contacts and the process for reporting a suspected data incident.",
  },
  {
    icon: FileCheck2,
    title: "Traceability & Audit Readiness",
    description:
      "Working papers, query logs and completion records can provide a clear handover trail for the work performed, checks completed and outstanding questions, in line with the agreed workflow.",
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
            description="Data protection responsibilities are defined by applicable law and the engagement agreement. During due diligence, clients can discuss processing roles, data categories, retention, access, international transfers and incident-notification expectations."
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

      <section className="border-t border-line bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Data Protection & GDPR"
            title="A considered approach to personal and financial information."
            description="UK GDPR and EU GDPR obligations depend on the parties, processing activities and jurisdictions involved. Axon works with clients to clarify the applicable responsibilities before personal data is handled."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-[6px] border border-line bg-surface p-6">
              <h2 className="font-display text-base font-bold text-navy-900">Purpose and minimisation</h2>
              <p className="mt-2 text-sm leading-relaxed text-body">Define the purpose and scope of processing, and provide only the information needed to complete the agreed services.</p>
            </div>
            <div className="rounded-[6px] border border-line bg-surface p-6">
              <h2 className="font-display text-base font-bold text-navy-900">Confidential handling</h2>
              <p className="mt-2 text-sm leading-relaxed text-body">Agree confidentiality, retention, permitted use and secure transfer expectations as part of the engagement and data-processing documentation.</p>
            </div>
            <div className="rounded-[6px] border border-line bg-surface p-6">
              <h2 className="font-display text-base font-bold text-navy-900">Secure client access</h2>
              <p className="mt-2 text-sm leading-relaxed text-body">Agree named users, required permissions, approved systems and access-change procedures with the client before work begins.</p>
            </div>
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
