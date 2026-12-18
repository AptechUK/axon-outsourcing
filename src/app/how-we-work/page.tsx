import { Check, Clock, ShieldCheck, Users } from "lucide-react";
import { Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { WORKFLOW_STAGES } from "@/data/company";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "How We Work",
  description:
    "Explore Axon Outsourcing's transparent six-stage delivery methodology: consultation, requirements, scoping, onboarding, delivery and continuous improvement.",
  path: "/how-we-work",
});

const ENGAGEMENT_MODELS = [
  {
    title: "Dedicated Accounting Professional (DAP)",
    bestFor: "Steady recurring portfolios and daily team collaboration",
    points: [
      "Named full-time professionals dedicated solely to your organisation",
      "Direct integration inside your communication tools and workflow board",
      "Long-term knowledge retention across recurring clients and entities",
    ],
  },
  {
    title: "Project & Batch Outsourcing",
    bestFor: "Peak tax seasons, year-end backlogs and variable volume",
    points: [
      "Defined scope and turnaround milestones per batch of jobs",
      "Flexible scaling ahead of statutory filing deadlines",
      "Template-matched review packs without permanent fixed overhead",
    ],
  },
  {
    title: "Hybrid Delivery Model",
    bestFor: "Growing firms blending continuity with peak resilience",
    points: [
      "Core recurring bookkeeping and payroll handled by dedicated staff",
      "Seasonal tax and year-end peaks absorbed by flexible team capacity",
      "Single point of operational coordination across both streams",
    ],
  },
];

export default function HowWeWorkPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "How We Work", path: "/how-we-work" },
        ])}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "How We Work" },
        ]}
        eyebrow="Delivery Methodology"
        title="Predictable onboarding, transparent workflows and calm execution."
        description="Successful cross-border outsourcing relies on clarity before the first ledger is touched. Our six-stage methodology integrates cleanly with your existing team, software and review rhythm."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Six-Stage Methodology"
            title="From initial conversation to continuous improvement."
          />

          <div className="mt-12 space-y-6">
            {WORKFLOW_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="grid gap-6 rounded-[8px] border border-line bg-white p-7 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="tabular-nums inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-bold text-axon-yellow">
                      {stage.step}
                    </span>
                    <span className="rounded-[3px] bg-axon-blue-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-axon-blue">
                      {stage.deliverable}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-[21px] font-bold text-navy-900">
                    {stage.title}
                  </h2>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-[15.5px] leading-relaxed text-body">
                    {stage.summary}
                  </p>
                  <ul className="mt-5 grid gap-2.5 border-t border-line pt-4 sm:grid-cols-3">
                    {stage.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2 text-[13.5px] text-ink"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-axon-green-dark"
                          aria-hidden="true"
                        />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Flexible Engagement Models"
            title="Choose the commercial structure that matches your demand."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <div
                key={model.title}
                className={`rounded-[6px] border border-line border-t-[3px] bg-white p-7 ${
                  idx === 0
                    ? "border-t-axon-blue"
                    : idx === 1
                    ? "border-t-axon-green"
                    : "border-t-navy-900"
                }`}
              >
                <h3 className="font-display text-lg font-bold text-navy-900">
                  {model.title}
                </h3>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Best for: {model.bestFor}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-4 text-[14px] text-body">
                  {model.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-axon-green-dark"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[6px] border border-line p-6">
              <Clock className="h-5 w-5 text-axon-blue" aria-hidden="true" />
              <h3 className="mt-3 font-display text-[17px] font-bold text-navy-900">
                Time-Zone Alignment
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-body">
                Structured daily overlap windows and clear end-of-day handover
                notes keep UK, Ireland, US, Canada and Australia stakeholders
                informed without friction.
              </p>
            </div>
            <div className="rounded-[6px] border border-line p-6">
              <Users className="h-5 w-5 text-axon-green-dark" aria-hidden="true" />
              <h3 className="mt-3 font-display text-[17px] font-bold text-navy-900">
                White-Label Discretion
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-body">
                All workpapers and query logs stay inside your practice
                relationship — protecting client ownership and brand consistency.
              </p>
            </div>
            <div className="rounded-[6px] border border-line p-6">
              <ShieldCheck className="h-5 w-5 text-navy-900" aria-hidden="true" />
              <h3 className="mt-3 font-display text-[17px] font-bold text-navy-900">
                Accountable Governance
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-body">
                Written scopes, documented escalation channels and periodic
                reviews ensure expectations remain aligned as volumes evolve.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
