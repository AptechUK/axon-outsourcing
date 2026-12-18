import type { InsightArticle } from "@/types";

export const INSIGHT_CATEGORIES = [
  "All",
  "Outsourcing Strategy",
  "Practice Management",
  "Security & Governance",
  "Accounting Technology",
  "Compliance Operations",
  "Global Delivery",
] as const;

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "preparing-accounting-practice-for-peak-season-capacity",
    title: "Preparing Your Accounting Practice for Peak Season Without Over-Hiring",
    category: "Practice Management",
    publishedDate: "2026-11-18",
    readTime: "6 min read",
    excerpt:
      "How managing partners balance fixed onshore staffing against recurring statutory deadlines using structured offshore workflows.",
    author: "Axon Editorial Team",
    keyTakeaways: [
      "Peak filing bottlenecks are predictable and rarely justify permanent year-round headcount.",
      "Documented working-paper checklists cut partner review time more effectively than ad-hoc outsourcing.",
      "Starting onboarding ahead of peak months gives teams time to calibrate quality and query etiquette.",
    ],
    sections: [
      {
        heading: "Why Last-Minute Staffing Fails",
        paragraphs: [
          "Across accounting practices in the UK, Ireland, North America and Australia, statutory deadlines create predictable seasonal surges. Waiting until filing backlogs accumulate before seeking capacity forces managers into hurried recruitment or late-night rework.",
          "An offshore partnership works best when it is treated as part of the firm's annual operating rhythm — established before peak deadlines arrive, with clear ownership of checklists and review milestones.",
        ],
      },
      {
        heading: "Standardise Before You Delegate",
        paragraphs: [
          "Before transferring a single client batch, document the three elements reviewers care about most: folder naming conventions, reconciliation standards and how missing client information should be escalated.",
        ],
        bullets: [
          "Define what 'review-ready' looks like on a single annotated sample file.",
          "Bundle client queries into one consolidated schedule rather than scattered emails.",
          "Set weekly WIP checkpoints so managers maintain clear pipeline visibility.",
        ],
      },
      {
        heading: "Matching the Model to the Workload",
        paragraphs: [
          "Not every workload requires the same commercial structure. Steady, recurring bookkeeping and payroll portfolios benefit from a Dedicated Accounting Professional who retains client context month to month, whereas seasonal year-end spikes are better absorbed through structured batch capacity.",
        ],
      },
    ],
  },
  {
    slug: "security-due-diligence-checklist-for-outsourcing-partners",
    title: "A Practical Data Security Checklist When Evaluating an Accounting Outsourcing Partner",
    category: "Security & Governance",
    publishedDate: "2026-10-29",
    readTime: "7 min read",
    excerpt:
      "Key technical, contractual and operational questions CFOs and managing partners should ask before sharing client financial records.",
    author: "Axon Editorial Team",
    keyTakeaways: [
      "Ask for current certificate scope and edition rather than relying on general security slogans.",
      "Verify how local downloads, USB access and remote sessions are restricted inside delivery centres.",
      "Confirm contractual confidentiality, sub-processing disclosures and offboarding revocation steps.",
    ],
    sections: [
      {
        heading: "Move Beyond Marketing Badges",
        paragraphs: [
          "When entrusting client ledgers, payroll files and tax identifiers to an external partner, high-level claims are never sufficient. Serious B2B due diligence examines how controls operate day to day across people, devices and cloud access.",
        ],
      },
      {
        heading: "Five Areas Every Review Should Cover",
        paragraphs: [
          "Whether you are an independent accounting practice or an enterprise finance team, structure your security assessment around five concrete pillars:",
        ],
        bullets: [
          "Information security governance — current certification status, scope boundaries and audit cadence.",
          "Access architecture — least-privilege permissions, multi-factor authentication and controlled remote environments.",
          "Endpoint and physical controls — policies preventing local storage or unauthorised copying of client records.",
          "People and confidentiality — background screening practices, signed NDAs and periodic security awareness training.",
          "Incident response and offboarding — clear escalation timelines and immediate access revocation when engagements conclude.",
        ],
      },
      {
        heading: "Shared Responsibility",
        paragraphs: [
          "Effective data security is a partnership. Using client-owned software subscriptions with scoped, individual user logins ensures full auditability and enables immediate revocation whenever roles change.",
        ],
      },
    ],
  },
  {
    slug: "dedicated-accounting-professional-vs-project-outsourcing",
    title: "Dedicated Accounting Professionals vs. Project Outsourcing: Choosing the Right Model",
    category: "Outsourcing Strategy",
    publishedDate: "2026-10-08",
    readTime: "5 min read",
    excerpt:
      "Comparing embedded full-time remote talent against flexible job-by-job capacity across cost predictability, continuity and oversight.",
    author: "Axon Editorial Team",
    keyTakeaways: [
      "Dedicated models excel for recurring, high-context portfolios and daily communication.",
      "Project-based models suit irregular peaks, historical catch-ups and variable volumes.",
      "Hybrid arrangements give growing firms both continuity and surge resilience.",
    ],
    sections: [
      {
        heading: "Start With Workload Predictability",
        paragraphs: [
          "The most common mistake first-time outsourcing buyers make is picking an engagement model before mapping how predictable their work actually is. A stable monthly bookkeeping portfolio behaves very differently from a quarterly year-end peak.",
        ],
      },
      {
        heading: "When a Dedicated Professional Fits Best",
        paragraphs: [
          "A Dedicated Accounting Professional (DAP) integrates directly into your daily meetings, software and task board. Because they work solely for your firm or finance department, institutional knowledge compounds each month — reducing briefing overhead and review friction.",
        ],
      },
      {
        heading: "When Project or Hybrid Delivery Wins",
        paragraphs: [
          "When volumes fluctuate sharply or you need to clear historical backlogs, flexible batch capacity avoids carrying idle hours in quieter months. Many established practices combine a core dedicated team with seasonal project capacity.",
        ],
      },
    ],
  },
  {
    slug: "clean-digital-bookkeeping-workflows-cloud-accounting",
    title: "Designing Frictionless Cloud Bookkeeping Workflows Across Borders",
    category: "Accounting Technology",
    publishedDate: "2026-09-21",
    readTime: "5 min read",
    excerpt:
      "How pairing structured document-capture habits with consistent coding rules accelerates month-end close and VAT readiness.",
    author: "Axon Editorial Team",
    keyTakeaways: [
      "Upstream document discipline removes the majority of downstream VAT and year-end rework.",
      "Bank rules should be reviewed periodically rather than left on autopilot.",
      "Standardised tracking categories turn compliance data into actionable management insight.",
    ],
    sections: [
      {
        heading: "Why Technology Alone Doesn't Eliminate Rework",
        paragraphs: [
          "Cloud platforms like Xero, QuickBooks Online and Sage combined with capture tools like Dext or AutoEntry dramatically speed up data entry. Yet without agreed coding rules and supplier review habits, automation can multiply small errors just as quickly.",
        ],
      },
      {
        heading: "Practical Controls That Scale",
        paragraphs: [
          "Global finance teams maintain crisp ledgers by combining software automation with lightweight human discipline:",
        ],
        bullets: [
          "Clear invoice approval cut-offs prior to period-end VAT and management packs.",
          "Quarterly review of bank rules and recurring tax-code mappings.",
          "Consistent naming of attachments and suspense-account clearance checklists.",
        ],
      },
    ],
  },
  {
    slug: "cross-border-handover-rhythms-uk-ireland-north-america",
    title: "Building Smooth Time-Zone Handover Rhythms Between Client Hubs and Delivery Centres",
    category: "Global Delivery",
    publishedDate: "2026-09-04",
    readTime: "4 min read",
    excerpt:
      "Practical communication structures that keep UK, Irish, North American and Australian finance teams aligned with India-based delivery.",
    author: "Axon Editorial Team",
    keyTakeaways: [
      "Intentional overlap windows matter far more than matching every working hour.",
      "Structured end-of-day summaries remove ambiguity for next-morning reviewers.",
      "One shared query log outperforms ad-hoc chat threads across time zones.",
    ],
    sections: [
      {
        heading: "Turning Geography Into an Operational Advantage",
        paragraphs: [
          "When managed deliberately, time-zone difference becomes a workflow asset: client queries raised at the end of a UK, Irish or North American business day can be processed and staged for morning review.",
        ],
      },
      {
        heading: "The Three Habits of High-Performing Distributed Teams",
        paragraphs: [
          "Teams that collaborate effortlessly across borders rely on predictable rhythms rather than constant availability:",
        ],
        bullets: [
          "Protected daily overlap window for live walkthroughs and urgent escalations.",
          "Concise written end-of-shift status notes covering completed items, blockers and priorities.",
          "Centralised WIP visibility so partners always know where each file stands.",
        ],
      },
    ],
  },
  {
    slug: "standardising-year-end-working-papers-for-faster-review",
    title: "Standardising Year-End Working Papers to Reduce Partner Review Time",
    category: "Compliance Operations",
    publishedDate: "2026-08-19",
    readTime: "6 min read",
    excerpt:
      "Simple referencing, lead-schedule and analytical-review habits that shorten statutory accounts turnaround across growing firms.",
    author: "Axon Editorial Team",
    keyTakeaways: [
      "Consistent indexing eliminates repeated searching through disorganised client PDFs.",
      "Clear variance commentary focuses partner attention on genuine judgements.",
      "Well-referenced files streamline both statutory accounts and downstream tax prep.",
    ],
    sections: [
      {
        heading: "Where Review Hours Actually Go",
        paragraphs: [
          "When managers analyse why year-end jobs stall in review, technical accounting complexity is rarely the sole cause. Far more time is lost chasing unreferenced attachments, reconciling unexplained balances or decoding inconsistent spreadsheets.",
        ],
      },
      {
        heading: "Elements of a Review-Ready File",
        paragraphs: [
          "High-trust outsourcing teams treat presentation and traceability as technical quality standards:",
        ],
        bullets: [
          "Cross-referenced lead schedules tying directly to the extended trial balance.",
          "Brief variance notes explaining material movements against the prior year.",
          "A single top-sheet highlighting assumptions, open points and proposed adjustments.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
