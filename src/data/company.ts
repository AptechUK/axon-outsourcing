import type { FAQItem, LeaderProfile, WorkflowStage } from "@/types";

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: "01",
    title: "Initial Consultation",
    summary:
      "A focused, confidential discussion with senior team members to explore your current capacity, priorities and operational pain points.",
    deliverable: "Discovery Summary",
    activities: [
      "Understand firm or finance-department structure",
      "Identify peak-season or recurring bottlenecks",
      "Confirm relevant jurisdictions and confidentiality expectations",
    ],
  },
  {
    step: "02",
    title: "Understanding Requirements",
    summary:
      "Detailed assessment of your software stack, file volumes, deadlines, working-paper standards and communication preferences.",
    deliverable: "Requirements Brief",
    activities: [
      "Document accounting, tax, payroll or audit platforms",
      "Map existing checklists, templates and review checkpoints",
      "Clarify time-zone overlap and escalation ownership",
    ],
  },
  {
    step: "03",
    title: "Defining Scope & Workflow",
    summary:
      "Clear written proposal covering service boundaries, turnaround expectations, security protocols, governance and pricing structure.",
    deliverable: "Written Scope & SLA",
    activities: [
      "Select dedicated (DAP), recurring or project-based model",
      "Agree NDA and data-handling governance documents",
      "Define measurable turnaround and quality expectations",
    ],
  },
  {
    step: "04",
    title: "Onboarding & Knowledge Transfer",
    summary:
      "Controlled environment setup, role-based access provisioning and structured walkthroughs of your templates and sample files.",
    deliverable: "Readiness Sign-Off",
    activities: [
      "Configure secure access and user permissions",
      "Conduct kickoff walkthroughs with nominated managers",
      "Validate conventions on an initial calibration batch",
    ],
  },
  {
    step: "05",
    title: "Service Delivery",
    summary:
      "Consistent day-to-day execution with internal quality checks, consolidated query logs and predictable handover schedules.",
    deliverable: "Review-Ready Files",
    activities: [
      "Execute recurring schedules and statutory preparation",
      "Perform internal technical checks prior to submission",
      "Track progress visibly through agreed status updates",
    ],
  },
  {
    step: "06",
    title: "Review & Continuous Improvement",
    summary:
      "Regular feedback cycles, SLA check-ins and proactive refinement to strengthen efficiency, quality and scalability over time.",
    deliverable: "Quarterly Review Notes",
    activities: [
      "Review turnaround consistency and feedback themes",
      "Refine checklists to cut recurring client queries",
      "Plan capacity proactively ahead of upcoming filing peaks",
    ],
  },
];

/**
 * Leadership roster compiled strictly from supplied mockup & public UK/IE pages.
 * Photos, exact spelling ("Rohit" vs "Rohith"), credentials, bios and LinkedIn URLs
 * MUST be confirmed by management prior to launch.
 */
export const LEADERSHIP_PROFILES: LeaderProfile[] = [
  {
    id: "rohit-garg",
    name: "Rohit Garg",
    credentials: "FCA, FIPA, CPA — [Confirm exact post-nominals]",
    role: "Managing Partner",
    bio: "Fellow Chartered Accountant leading international business strategy, client partnerships and long-term practice relationships across UK, Ireland and global markets.",
    focusAreas: [
      "International practice partnerships",
      "Strategic growth & governance",
      "Cross-border client relations",
    ],
    status: "pending-approval",
    verificationNote:
      "Public directories vary between 'Rohit' and 'Rohith'. Mockup lists 'FCA, FIPA' since 2004; press adds 'CPA' (CPA Ireland). Confirm exact approved bio, photo and LinkedIn URL.",
  },
  {
    id: "geetika-garg",
    name: "Geetika Garg",
    credentials: "FCA, CPA, MBA — [Confirm exact post-nominals]",
    role: "Outsourcing Partner",
    bio: "Fellow Chartered Accountant overseeing delivery operations, quality governance, workflow alignment and team readiness across international outsourcing engagements.",
    focusAreas: [
      "Delivery operations & quality control",
      "European & international process alignment",
      "Team leadership & talent development",
    ],
    status: "pending-approval",
    verificationNote:
      "Mockup lists 'FCA, CPA' since 2007 and EU expansion since 2010; UK/press also cite 'MBA'. Confirm exact approved bio, photo and LinkedIn URL.",
  },
];

export const CORE_VALUES = [
  {
    title: "Technical Rigour",
    description:
      "Every reconciliation, schedule and return follows structured checklists and review standards built for professional accountability.",
  },
  {
    title: "Confidentiality First",
    description:
      "Client financial data is entrusted to us with high responsibility. Controlled access, discretion and clear accountability underpin every engagement.",
  },
  {
    title: "Dependable Continuity",
    description:
      "We build repeatable processes and structured teams designed for long-term relationships — not fragile short-term arrangements.",
  },
  {
    title: "Human Clarity",
    description:
      "Direct communication, consolidated query logs and realistic timelines make collaboration effortless across borders and time zones.",
  },
];

export const HOME_FAQS: FAQItem[] = [
  {
    question: "How does an engagement with Axon Outsourcing begin?",
    answer:
      "Every relationship starts with a confidential consultation to understand your practice or finance-team workload, software environment, deadlines and security requirements. From there, we propose a clear written scope and onboarding plan with no obligation.",
  },
  {
    question: "How do you protect sensitive client financial data?",
    answer:
      "Security is embedded across infrastructure, people and processes — including controlled access environments, least-privilege permissions, confidentiality agreements and documented audit trails. Current certification editions and security questionnaire responses are shared directly during due diligence.",
  },
  {
    question: "Which accounting and payroll platforms do you work with?",
    answer:
      "We integrate directly inside the platforms our clients already use, including Xero, QuickBooks, Sage, Surf Accounts, IRIS, CCH, Caseware, BrightPay, Moneysoft, Dext and AutoEntry. No disruptive software migration is required.",
  },
  {
    question: "What is the difference between a Dedicated Accounting Professional (DAP) and project-based outsourcing?",
    answer:
      "Our DAP model allocates full-time, named professionals exclusively to your firm or business — ideal for steady recurring portfolios and embedded collaboration. Project-based or batch outsourcing suits seasonal peaks, backlog clearance or variable job flows.",
  },
  {
    question: "Do you retain white-label confidentiality for accounting firms?",
    answer:
      "Yes. For CPA, CA and accountancy practices, our standard operating model is strictly white-label. All work, status updates and query schedules go exclusively to your nominated practice contacts unless you instruct otherwise.",
  },
  {
    question: "Which international markets and time zones do you support?",
    answer:
      "Axon serves relationships across the United Kingdom, Ireland, the United States, Canada, Australia and India. Overlap windows and handover schedules are tailored to each client's business hours during scoping.",
  },
];

export const COMPARISON_ROWS = [
  {
    dimension: "Talent & Oversight",
    inHouse: "Depends on each individual hire and internal review capacity",
    genericVendor: "Often rotating shared pools with inconsistent oversight",
    axon: "Qualified accounting oversight with documented quality checks",
  },
  {
    dimension: "Team Continuity",
    inHouse: "Single-person dependency during leave or turnover",
    genericVendor: "Frequent handoffs across unlinked ticketing queues",
    axon: "Named contacts, structured SOPs and operational continuity",
  },
  {
    dimension: "Data Security & Governance",
    inHouse: "Varies with internal IT maturity and policies",
    genericVendor: "Informal device controls; limited independent auditability",
    axon: "Controlled environments, role-based access and NDA-bound staff",
  },
  {
    dimension: "Seasonal Scalability",
    inHouse: "Fixed overhead year-round or slow peak-season recruiting",
    genericVendor: "Rigid minimums or uneven surge quality",
    axon: "Flexible mix of dedicated (DAP) and peak-season capacity",
  },
  {
    dimension: "Software Integration",
    inHouse: "Uses internal stack directly",
    genericVendor: "May impose proprietary portals or manual exports",
    axon: "Works directly inside your existing cloud or desktop tools",
  },
  {
    dimension: "Total Cost Predictability",
    inHouse: "Salary, benefits, recruitment fees, workspace & software",
    genericVendor: "Low headline rate, hidden rework and partner review cost",
    axon: "Transparent scope and agreed commercial structure",
  },
];
