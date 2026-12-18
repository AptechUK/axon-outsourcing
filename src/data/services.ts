import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "accounting-outsourcing",
    title: "Accounting Outsourcing",
    shortTitle: "Accounting",
    category: "Core Accounting",
    iconName: "Calculator",
    summary:
      "Structured management and financial accounting delivered inside your existing systems, keeping records accurate, reconciled and review-ready throughout the year.",
    heroSubtitle:
      "Extend your finance capability with qualified professionals who maintain timely, transparent financial records across entities and reporting periods.",
    overview: [
      "Modern finance teams and accountancy practices cannot afford to treat accounting as an annual bottleneck. Delays in reconciliations, close cycles or management packs restrict advisory decisions and erode client confidence.",
      "Axon Outsourcing operates as a dependable extension of your accounting function. Our teams follow documented close checklists, preserve clear working papers, and integrate directly with your cloud or desktop platforms so partners and finance directors always retain oversight.",
    ],
    whoNeedsIt: [
      "Accounting practices managing recurring monthly and quarterly client portfolios.",
      "Growing SMEs seeking structured financial reporting before building a full internal department.",
      "Multi-entity groups requiring consistent chart-of-accounts governance across subsidiaries.",
      "Finance directors aiming to shorten month-end close timelines.",
    ],
    deliverables: [
      "Monthly and quarterly management accounts packs",
      "General ledger maintenance and journal postings",
      "Balance sheet reconciliations and variance schedules",
      "Fixed asset register updates and depreciation schedules",
      "Accounts payable and receivable ledger oversight",
      "Intercompany reconciliation and consolidation support",
    ],
    engagementApproach: [
      {
        title: "Scope & Chart Mapping",
        detail: "We document reporting calendars, materiality thresholds, review owners and ledger conventions.",
      },
      {
        title: "Controlled Transition",
        detail: "Historical balances and open items are validated alongside your team before live close cycles begin.",
      },
      {
        title: "Recurring Close Execution",
        detail: "Dedicated accountants prepare schedules, post entries and escalate exceptions proactively.",
      },
      {
        title: "Partner / FD Review",
        detail: "Final packs arrive structured for efficient sign-off, accompanied by query logs and completion notes.",
      },
    ],
    software: ["Xero", "QuickBooks Online", "Sage 50", "Sage Business Cloud", "Surf Accounts"],
    benefits: [
      "Predictable close schedules and timely financial visibility",
      "Reduced administrative burden on senior partners and finance leads",
      "Documented working papers ready for external review or audit",
      "Scalable delivery aligned with seasonal or portfolio growth",
    ],
    faqs: [
      {
        question: "Do we need to migrate to a new accounting platform?",
        answer:
          "No. Our teams work directly inside the cloud or hosted accounting software your organisation or practice already uses, preserving your workflows and historical data.",
      },
      {
        question: "Who reviews the accounting packs before we see them?",
        answer:
          "Work passes through internal quality review checks against your documented checklist before reaching your nominated manager, partner or finance director for final approval.",
      },
      {
        question: "Can we start with a limited group of entities?",
        answer:
          "Yes. Most clients begin with a clearly defined portfolio or single close cycle, then expand once working cadence and output quality are established.",
      },
    ],
    jurisdictionNote:
      "Specific statutory reporting frameworks and local GAAP/IFRS scope are agreed in writing during onboarding based on client jurisdiction.",
    relatedSlugs: ["bookkeeping-services", "year-end-accounts", "dedicated-accounting-professional"],
  },
  {
    slug: "bookkeeping-services",
    title: "Bookkeeping Services",
    shortTitle: "Bookkeeping",
    category: "Core Accounting",
    iconName: "BookOpen",
    summary:
      "Accurate, day-to-day transaction processing, bank reconciliations and control account upkeep — freeing your onshore team for higher-value advisory work.",
    heroSubtitle:
      "Consistent daily and weekly bookkeeping that keeps client ledgers clean, audit-ready and prepared for tax, VAT and year-end reporting.",
    overview: [
      "Clean year-end accounts and timely tax filings begin with disciplined bookkeeping. Backlogs, unallocated transactions and inconsistent coding create costly rework for both accounting firms and internal finance leads.",
      "Axon provides structured, recurring bookkeeping delivered by trained accounting personnel operating to agreed service levels. Whether processing high-volume retail feeds or managing clean-up assignments for new clients, our focus is accuracy and traceability.",
    ],
    whoNeedsIt: [
      "Accountancy and bookkeeping practices looking to relieve partner and manager bottlenecks.",
      "SMEs processing regular supplier invoices, customer receipts and bank transactions.",
      "E-commerce and service businesses managing high transaction volumes.",
      "Practices onboarding clients with historic ledger backlogs.",
    ],
    deliverables: [
      "Bank, credit card and payment-gateway reconciliations",
      "Sales and purchase ledger invoice coding and processing",
      "Supplier statement reconciliations and aged ledger reviews",
      "Expense claim processing and digital receipt matching",
      "Nominal ledger clean-up and suspense account clearance",
      "Pre-period-end readiness checks for VAT and management reporting",
    ],
    engagementApproach: [
      {
        title: "Document Flow Design",
        detail: "Establish clean digital capture channels (such as Dext or AutoEntry) and clear approval rules.",
      },
      {
        title: "Coding Rules & Exceptions",
        detail: "Confirm tax codes, tracking categories and treatment of recurring supplier transactions.",
      },
      {
        title: "Scheduled Processing",
        detail: "Daily, weekly or monthly processing rhythms aligned with your reporting deadlines.",
      },
      {
        title: "Structured Query Resolution",
        detail: "Unresolved items are batched clearly rather than generating scattered ad-hoc emails.",
      },
    ],
    software: ["Xero", "QuickBooks Online", "Sage", "Surf Accounts", "Dext (Receipt Bank)", "AutoEntry"],
    benefits: [
      "Up-to-date cash and ledger visibility without chasing backlogs",
      "Fewer coding errors flowing into VAT and year-end accounts",
      "Consistent audit trail linking every entry to source documentation",
      "Elastic capacity for new client onboarding and backlog recovery",
    ],
    faqs: [
      {
        question: "How are missing receipts or unclear transactions handled?",
        answer:
          "We maintain a single consolidated query schedule per client or period so your team or end-client can clarify items quickly in one place.",
      },
      {
        question: "Can you clear historical bookkeeping backlogs?",
        answer:
          "Yes. We routinely scope fixed-period catch-up projects to bring ledgers current before moving into a steady recurring schedule.",
      },
    ],
    jurisdictionNote:
      "Tax-code mapping and indirect tax treatment are configured per client jurisdiction and signed off during onboarding.",
    relatedSlugs: ["vat-services", "accounting-outsourcing", "payroll-outsourcing"],
  },
  {
    slug: "tax-outsourcing",
    title: "Tax Outsourcing",
    shortTitle: "Tax",
    category: "Tax & Compliance",
    iconName: "Landmark",
    summary:
      "Scalable corporate and personal tax return preparation support built to help practices navigate peak filing seasons accurately and on schedule.",
    heroSubtitle:
      "Structured tax computation and return preparation under your firm's review — easing peak-season pressure without compromising technical rigour.",
    overview: [
      "Seasonal filing deadlines place severe strain on accounting and tax practices. Recruiting permanent staff solely to absorb short-term peaks is costly and rarely sustainable.",
      "Axon supports practices with disciplined tax return preparation, supporting schedules and draft computations. Your partners remain in complete control of advisory judgements, client communication and final statutory filing sign-off.",
    ],
    whoNeedsIt: [
      "Accountancy practices managing high volumes of annual personal and corporate returns.",
      "Tax departments facing concentrated seasonal filing deadlines.",
      "CPA and CA firms expanding their compliance client base without proportional fixed overhead.",
    ],
    deliverables: [
      "Draft corporate tax computations and supporting schedules",
      "Personal and self-assessment return preparation support",
      "Capital allowances, loss relief and adjustment schedules",
      "Source-document cross-referencing and missing-information logs",
      "Draft returns prepared within your practice tax software",
      "Structured review files ready for partner sign-off",
    ],
    engagementApproach: [
      {
        title: "Checklist Alignment",
        detail: "Adopt your firm's exact tax workpaper templates, disclosure checklists and risk flags.",
      },
      {
        title: "Batch Prioritisation",
        detail: "Sequence return preparation around statutory deadlines and internal partner review calendars.",
      },
      {
        title: "Preparation & QC",
        detail: "Draft computations and returns undergo internal review before delivery to your practice.",
      },
      {
        title: "Final Review Support",
        detail: "Revisions following partner review notes are completed promptly to preserve filing timelines.",
      },
    ],
    software: ["IRIS", "CCH", "ROS (Ireland)", "Xero Tax", "Practice-Provided Tax Platforms"],
    benefits: [
      "Smoother peak-season execution without overtime burnout",
      "Consistent, traceable tax workpapers across every return",
      "Faster turnaround from client document receipt to partner review",
      "Retained onshore partner control over advice and client filing",
    ],
    faqs: [
      {
        question: "Do you file returns directly with tax authorities on behalf of clients?",
        answer:
          "Unless specifically instructed under an approved engagement scope, Axon prepares draft computations, schedules and returns for review and final submission by your onshore firm or authorised signatory.",
      },
      {
        question: "Which tax jurisdictions are covered?",
        answer:
          "Axon has established public experience supporting UK and Irish tax compliance workflows (including Irish Form 11 and CT1 and UK personal/corporate returns). Exact coverage for US, Canadian or Australian returns should be confirmed during consultation based on scope.",
      },
    ],
    jurisdictionNote:
      "Scope of jurisdiction-specific tax preparation (UK, Ireland, US, Canada, Australia) is formally confirmed during engagement scoping based on software access and technical requirements.",
    relatedSlugs: ["year-end-accounts", "cpa-ca-practice-support", "vat-services"],
  },
  {
    slug: "payroll-outsourcing",
    title: "Payroll Outsourcing",
    shortTitle: "Payroll",
    category: "Payroll",
    iconName: "Users",
    summary:
      "Confidential, deadline-driven payroll processing executed inside your chosen payroll software with strict accuracy checks and exception logging.",
    heroSubtitle:
      "Reliable weekly, fortnightly and monthly payroll execution that protects employee trust, confidentiality and statutory deadlines.",
    overview: [
      "Payroll carries zero tolerance for errors or missed deadlines. Late adjustments, leaver calculations and compliance updates consume disproportionate time inside busy practices and SME finance teams.",
      "Axon's payroll specialists run structured, repeatable processing checklists across leading payroll platforms. Every pay run is reconciled, variance-checked and prepared cleanly for final approval before submission.",
    ],
    whoNeedsIt: [
      "Accounting practices managing recurring payroll bureaus for dozens of client employers.",
      "SMEs seeking confidential, accurate payroll administration without single-person risk.",
      "Growing employers managing variable hours, starters, leavers and recurring benefit deductions.",
    ],
    deliverables: [
      "Weekly, fortnightly, four-weekly and monthly payroll runs",
      "Starter, leaver and statutory absence processing",
      "Draft payslips, payroll summaries and gross-to-net variance reports",
      "Pension and deduction reconciliation schedules (where in scope)",
      "Year-end payroll reconciliation and reporting packs",
      "Preparation of submission files for client/practice authorisation",
    ],
    engagementApproach: [
      {
        title: "Pay Calendar Setup",
        detail: "Map cut-off dates, input templates, authorisation windows and submission deadlines.",
      },
      {
        title: "Parallel Check (Optional)",
        detail: "Validate outputs against a prior cycle or parallel test run before transitioning live.",
      },
      {
        title: "Controlled Processing",
        detail: "Inputs are processed, reconciled against prior periods and reviewed for anomalies.",
      },
      {
        title: "Approval & Handover",
        detail: "Final summaries and payslip drafts are delivered on schedule for sign-off and release.",
      },
    ],
    software: ["BrightPay", "Moneysoft", "Sage Payroll", "QuickBooks Payroll"],
    benefits: [
      "Reduced dependency on any single internal payroll administrator",
      "Strict confidentiality backed by role-based access controls",
      "Consistent variance checks before payslips are issued",
      "Reliable turnaround across compressed monthly and year-end deadlines",
    ],
    faqs: [
      {
        question: "How is sensitive employee payroll data protected?",
        answer:
          "Payroll files are accessed exclusively via controlled, secure environments with role-based permissions, confidentiality obligations and documented processing trails.",
      },
      {
        question: "Can we handle payroll bureau clients across multiple frequencies?",
        answer:
          "Yes. We structure dedicated calendars covering weekly, fortnightly, four-weekly and monthly cycles across your client roster.",
      },
    ],
    jurisdictionNote:
      "Payroll processing is configured to agreed statutory rules and client-nominated software. Confirm UK, Ireland or other regional payroll coverage during your initial consultation.",
    relatedSlugs: ["bookkeeping-services", "accounting-outsourcing", "cpa-ca-practice-support"],
  },
  {
    slug: "vat-services",
    title: "VAT Services",
    shortTitle: "VAT",
    category: "Tax & Compliance",
    iconName: "Receipt",
    summary:
      "Timely VAT reconciliations, transaction reviews and draft return preparation designed to eliminate last-minute filing pressure.",
    heroSubtitle:
      "Disciplined VAT control and return preparation that helps businesses and practices submit accurate figures ahead of statutory deadlines.",
    overview: [
      "Indirect tax errors are often caused by rushed period-end preparation, incorrect tax codes or unreviewed reverse-charge and cross-border transactions. Reconciling VAT cleanly requires attention to every underlying source document.",
      "Axon prepares structured VAT reconciliations, exception reports and draft returns aligned with your underlying bookkeeping software — giving reviewers full visibility before any return is approved or submitted.",
    ],
    whoNeedsIt: [
      "Accountancy firms managing recurring VAT deadlines across large client books.",
      "SMEs and trading businesses handling high invoice volumes and multiple tax rates.",
      "Finance teams preparing for digital tax reporting and period-end reconciliations.",
    ],
    deliverables: [
      "Draft periodic VAT returns and supporting control schedules",
      "Input and output tax transaction sampling and anomaly checks",
      "Cross-border, zero-rated and exempt coding exception logs",
      "Reconciliation of VAT control accounts to the general ledger",
      "Digital-record readiness and source-document verification",
      "Review pack handover ready for client or partner approval",
    ],
    engagementApproach: [
      {
        title: "Scheme & Period Review",
        detail: "Confirm accounting basis, VAT scheme, filing frequency and digital submission requirements.",
      },
      {
        title: "Source Data Audit",
        detail: "Verify completeness of bank feeds, invoices and expense records before running returns.",
      },
      {
        title: "Return Preparation",
        detail: "Compile draft returns, reconcile control accounts and highlight unusual movements.",
      },
      {
        title: "Sign-Off Package",
        detail: "Deliver clear backup schedules allowing rapid approval ahead of deadline day.",
      },
    ],
    software: ["Xero", "QuickBooks Online", "Sage", "Surf Accounts", "Dext", "AutoEntry"],
    benefits: [
      "Eliminates last-minute period-end scrambles",
      "Transparent backup schedules linking box totals to ledger detail",
      "Consistent exception checking for misclassified transactions",
      "Smooth alignment with ongoing bookkeeping and management accounts",
    ],
    faqs: [
      {
        question: "Do you flag unusual tax-code entries before drafting the return?",
        answer:
          "Yes. Every VAT review pack includes a short exception note flagging high-value, unusual or missing-documentation entries so reviewers can resolve them confidently.",
      },
      {
        question: "Can VAT preparation be bundled with monthly bookkeeping?",
        answer:
          "Combining bookkeeping and VAT preparation is the most efficient approach, as transactions are checked accurately as they are coded rather than reworked at quarter-end.",
      },
    ],
    jurisdictionNote:
      "Indirect tax rules (e.g., UK VAT, Irish VAT, or equivalent GST/sales tax regimes) are scoped strictly per client jurisdiction during onboarding.",
    relatedSlugs: ["bookkeeping-services", "tax-outsourcing", "year-end-accounts"],
  },
  {
    slug: "year-end-accounts",
    title: "Year-End Accounts",
    shortTitle: "Year-End",
    category: "Tax & Compliance",
    iconName: "FileSpreadsheet",
    summary:
      "Structured statutory accounts preparation, trial balance postings and comprehensive lead schedules delivered to your practice's exact standards.",
    heroSubtitle:
      "Turn incomplete records into clean, partner-ready year-end accounts files — consistently formatted inside your own accounts production software.",
    overview: [
      "Year-end accounts remain one of the most time-intensive compliance deliverables for accounting practices. Incomplete client records, inconsistent working papers and review rework stall partner capacity for months.",
      "Axon prepares structured year-end files with reconciled lead schedules, analytical comparisons and draft statutory statements in the exact templates your practice uses — helping partners finish jobs faster with complete confidence.",
    ],
    whoNeedsIt: [
      "Chartered and certified accountancy practices managing annual company and sole-trader portfolios.",
      "Growing firms facing partner review bottlenecks during statutory filing peaks.",
      "Enterprises coordinating annual accounts preparation across multiple subsidiaries.",
    ],
    deliverables: [
      "Extended trial balances and adjustment journals",
      "Comprehensive Excel working-paper files and lead schedules",
      "Draft statutory accounts in accounts production software",
      "Prior-year comparative and analytical review commentary",
      "Fixed asset, accruals, prepayments and loan reconciliation schedules",
      "iXBRL tagging preparation support (where applicable to scope)",
    ],
    engagementApproach: [
      {
        title: "Template Calibration",
        detail: "Align directly with your practice's working-paper workbook, referencing index and review expectations.",
      },
      {
        title: "Record Assessment",
        detail: "Confirm completeness of client records and log missing documents at the outset.",
      },
      {
        title: "File Assembly",
        detail: "Reconcile balance sheet lines, prepare draft accounts and cross-reference every schedule.",
      },
      {
        title: "Review & Finalisation",
        detail: "Respond promptly to partner review points until the file is ready for approval.",
      },
    ],
    software: ["IRIS", "CCH", "Caseware", "Sage Accounts Production", "Xero Practice Manager"],
    benefits: [
      "Faster job turnaround from records-in to partner sign-off",
      "Consistent, well-referenced working papers across every client file",
      "Lower partner review time thanks to structured query logs",
      "Supports FRS 102 / FRS 105 workflows where relevant to UK and Irish engagements",
    ],
    faqs: [
      {
        question: "Will the working papers match our existing firm layout?",
        answer:
          "Yes. We adopt your firm's standard referencing, lead schedules and disclosure checklists rather than imposing an unfamiliar template.",
      },
      {
        question: "Can you work from incomplete or manual client records?",
        answer:
          "Yes. Our teams regularly work from mixed bank statements, spreadsheets and incomplete digital records, documenting assumptions and outstanding items clearly.",
      },
    ],
    jurisdictionNote:
      "Public materials confirm experience with UK and Irish statutory frameworks (including FRS 102 and FRS 105). Scope for additional jurisdictions is confirmed during consultation.",
    relatedSlugs: ["audit-non-audit-support", "tax-outsourcing", "cpa-ca-practice-support"],
  },
  {
    slug: "cpa-ca-practice-support",
    title: "CPA & CA Practice Support",
    shortTitle: "CPA & CA Support",
    category: "Practice Support",
    iconName: "Building2",
    summary:
      "Discreet, white-label back-office delivery built specifically for accounting, CPA and chartered accountancy practices across international markets.",
    heroSubtitle:
      "Expand practice capacity, protect client margins and let onshore partners concentrate on advisory relationships instead of production backlogs.",
    overview: [
      "Practice owners face a structural challenge: skilled local accounting talent is scarce and expensive, yet client expectations around turnaround speed and advisory insight continue to rise.",
      "Axon acts as a trusted white-label production partner behind the scenes. We never contact your end clients directly without your instruction, and we align every deliverable with your practice's software, quality standards and review methodology.",
    ],
    whoNeedsIt: [
      "Managing partners seeking reliable overflow and recurring compliance capacity.",
      "CPA and CA firms transitioning staff time from compliance prep to advisory services.",
      "Multi-partner practices seeking standardised workpapers across offices.",
    ],
    deliverables: [
      "White-label bookkeeping, payroll, VAT and year-end accounts",
      "Tax return preparation and supporting review schedules",
      "Dedicated workflow coordination with your practice managers",
      "Audit and non-audit file preparation support",
      "Peak-season surge capacity planned around filing calendars",
      "Standardised query logs and job-status reporting",
    ],
    engagementApproach: [
      {
        title: "Practice Discovery",
        detail: "Map service lines, peak months, software tools and manager review preferences.",
      },
      {
        title: "Engagement Model Selection",
        detail: "Choose between job-by-job outsourcing, recurring portfolio support or dedicated DAP staff.",
      },
      {
        title: "Pilot & Calibration",
        detail: "Validate turnaround, referencing style and communication cadence on a defined starter batch.",
      },
      {
        title: "Integrated Delivery",
        detail: "Weekly status checkpoints keep every job visible across your practice pipeline.",
      },
    ],
    software: ["Xero", "QuickBooks", "Sage", "IRIS", "CCH", "Caseware", "Surf Accounts", "BrightPay"],
    benefits: [
      "Complete white-label discretion protecting your client relationships",
      "Improved practice realisation and predictable delivery costs",
      "More partner and senior-manager capacity for client advisory",
      "Flexible scaling through tax and statutory filing peaks",
    ],
    faqs: [
      {
        question: "Will you communicate directly with our practice's clients?",
        answer:
          "No. Our standard model is strictly white-label: all work, queries and deliverables flow exclusively through your nominated practice contacts unless you formally direct otherwise.",
      },
      {
        question: "Can we combine project-based work with a dedicated team member?",
        answer:
          "Yes. Many firms assign core recurring bookkeeping to a Dedicated Accounting Professional while routing peak-season year-end or tax batches through flexible capacity.",
      },
    ],
    jurisdictionNote:
      "Service scope is tailored per practice based on jurisdiction, regulatory body guidelines and client confidentiality requirements.",
    relatedSlugs: ["dedicated-accounting-professional", "year-end-accounts", "audit-non-audit-support"],
  },
  {
    slug: "dedicated-accounting-professional",
    title: "Dedicated Accounting Professional (DAP)",
    shortTitle: "Dedicated Staff (DAP)",
    category: "Practice Support",
    iconName: "UserCheck",
    summary:
      "Full-time accounting professionals allocated exclusively to your firm or finance department — working inside your systems as an extension of your team.",
    heroSubtitle:
      "Retain continuity, institutional knowledge and direct communication with dedicated remote professionals backed by structured operational oversight.",
    overview: [
      "Unlike shared freelance pools or rotating ticket queues, the Dedicated Accounting Professional (DAP) model assigns named professionals who work solely on your engagements every working day.",
      "Your dedicated resource adopts your software, naming conventions, communication channels and task priorities — while Axon handles recruitment continuity, IT infrastructure, security governance and HR administration behind the scenes.",
    ],
    whoNeedsIt: [
      "Accounting practices with steady, ongoing compliance and bookkeeping demand.",
      "Finance directors seeking consistent support without local recruitment delays.",
      "Multi-entity SMEs needing a dedicated accounts assistant or senior preparer.",
      "Firms building long-term offshore capacity embedded in daily workflows.",
    ],
    deliverables: [
      "Full-time dedicated allocation aligned to agreed working-hour overlap",
      "Direct communication via your preferred messaging, email or video tools",
      "Execution across bookkeeping, accounts, payroll, VAT or tax scope",
      "Daily task tracking and transparent progress reporting",
      "Operational oversight and backup continuity planning",
      "Structured onboarding and security-controlled workstation environment",
    ],
    engagementApproach: [
      {
        title: "Role Profiling",
        detail: "Define qualifications, software experience, tasks and time-zone overlap expectations.",
      },
      {
        title: "Candidate Selection",
        detail: "Review shortlisted profiles and interview prospective professionals before confirming.",
      },
      {
        title: "Structured Onboarding",
        detail: "Complete confidentiality controls, system provisioning and SOP walkthroughs.",
      },
      {
        title: "Ongoing Performance Care",
        detail: "Regular check-ins ensure productivity, quality alignment and continuity.",
      },
    ],
    software: ["Xero", "QuickBooks", "Sage", "IRIS", "CCH", "Caseware", "Microsoft 365", "Client-Nominated Tools"],
    benefits: [
      "Consistent knowledge retention across your recurring client portfolio",
      "No local payroll, workspace, IT hardware or recruitment overhead",
      "Direct working relationship without ticket-queue friction",
      "Institutional security controls rather than isolated home-working risk",
    ],
    faqs: [
      {
        question: "How is a DAP different from hiring a freelancer?",
        answer:
          "A DAP operates from Axon's managed, security-governed delivery environment with formal confidentiality controls, senior technical oversight and continuity support — eliminating the risk of an unmanaged individual contractor.",
      },
      {
        question: "Can we interview professionals before onboarding starts?",
        answer:
          "Yes. You speak directly with shortlisted candidates to assess communication clarity, technical background and software familiarity before committing.",
      },
    ],
    jurisdictionNote:
      "Working-hour overlap windows for UK, Ireland, US, Canada and Australia are agreed explicitly in each DAP engagement schedule.",
    relatedSlugs: ["cpa-ca-practice-support", "accounting-outsourcing", "bookkeeping-services"],
  },
  {
    slug: "audit-non-audit-support",
    title: "Audit & Non-Audit Support",
    shortTitle: "Audit Support",
    category: "Governance",
    iconName: "ShieldCheck",
    summary:
      "Structured audit file assembly, sampling preparation and non-audit working papers prepared to support your onshore engagement team.",
    heroSubtitle:
      "Free senior auditors and managers to focus on professional judgement while our team prepares clean, indexed audit and assurance files.",
    overview: [
      "Statutory audit and assurance engagements carry heavy documentation burdens. Assembling PBC requests, indexing evidence, casting financial statements and documenting routine lead schedules takes valuable hours away from risk assessment and partner judgement.",
      "Axon supports audit and non-audit teams with disciplined file preparation inside your nominated templates — strengthening file consistency while preserving full onshore responsibility for audit opinion and statutory sign-off.",
    ],
    whoNeedsIt: [
      "Audit practices preparing recurring statutory and non-audit engagement files.",
      "Mid-tier firms managing seasonal audit bottlenecks.",
      "Engagement managers seeking cleaner PBC tracking and workpaper indexing.",
    ],
    deliverables: [
      "Draft audit file setup, referencing and index organisation",
      "Lead schedules and trial balance mapping",
      "Sampling support and voucher-to-ledger cross-referencing",
      "PBC (Prepared by Client) list tracking and completeness logs",
      "Financial statement casting and disclosure checklist support",
      "Non-audit and compilation engagement working-paper files",
    ],
    engagementApproach: [
      {
        title: "Methodology Alignment",
        detail: "Adopt your firm's audit software templates and documentation conventions.",
      },
      {
        title: "Planning Pack Support",
        detail: "Organise prior-year carry-forward items, opening balances and PBC trackers.",
      },
      {
        title: "Fieldwork Assistance",
        detail: "Document routine testing schedules, reconciliations and evidence cross-links.",
      },
      {
        title: "Manager Review Readiness",
        detail: "Deliver clearly indexed files highlighting open points for senior judgement.",
      },
    ],
    software: ["Caseware", "Client-Provided Audit Platforms", "Excel Workpaper Suites", "Practice Template Packs"],
    benefits: [
      "More onshore manager hours available for risk assessment and judgement",
      "Consistently indexed files with fewer late-stage documentation gaps",
      "Smoother coordination around tight statutory audit timetables",
      "Full retention of independence, review and sign-off by the onshore firm",
    ],
    faqs: [
      {
        question: "Does Axon sign off audit opinions or statutory reports?",
        answer:
          "No. Axon strictly provides back-office preparation and documentation support. All audit judgements, conclusions and statutory sign-offs remain with your regulated onshore audit firm.",
      },
      {
        question: "Can you follow our existing audit pack templates?",
        answer:
          "Yes. Public materials cite experience working with structured UK and Irish professional templates (such as ICAEW, ACCA and Omnipro formats); exact templates are confirmed during scoping.",
      },
    ],
    jurisdictionNote:
      "Public materials cite support aligned with UK/Irish template ecosystems. Scope, ethical-standard considerations and jurisdictional applicability are confirmed prior to engagement.",
    relatedSlugs: ["year-end-accounts", "cpa-ca-practice-support", "company-secretarial-services"],
  },
  {
    slug: "company-secretarial-services",
    title: "Company Secretarial Services",
    shortTitle: "Company Secretarial",
    category: "Governance",
    iconName: "Briefcase",
    summary:
      "Administrative governance support covering statutory records, routine compliance reminders and filing preparation for busy practices and groups.",
    heroSubtitle:
      "Keep corporate registers accurate and routine filing calendars on track with disciplined back-office secretarial administration.",
    overview: [
      "Routine statutory housekeeping — maintaining officer details, tracking confirmation dates and preparing standard forms — is essential for corporate governance yet easy to overlook during busy reporting periods.",
      "Axon provides organised administrative support for company secretarial tasks under your firm's or legal team's direction, helping maintain clean statutory records and avoiding late-filing penalties.",
    ],
    whoNeedsIt: [
      "Accountancy practices offering company secretarial services alongside compliance packages.",
      "Multi-entity groups tracking statutory deadlines across subsidiaries.",
      "SMEs requiring structured administrative upkeep for corporate records.",
    ],
    deliverables: [
      "Statutory deadline tracking calendars and proactive reminders",
      "Preparation of draft annual returns and routine change notifications",
      "Maintenance of statutory registers and corporate record packs",
      "Routine board minute and resolution template preparation (administrative)",
      "Entity document archiving and compliance checklist management",
    ],
    engagementApproach: [
      {
        title: "Register Audit",
        detail: "Compile existing corporate records, filing dates and officer registers.",
      },
      {
        title: "Compliance Calendar",
        detail: "Establish automated internal reminders ahead of statutory filing milestones.",
      },
      {
        title: "Draft Preparation",
        detail: "Prepare draft documentation and routine forms for authorised review.",
      },
      {
        title: "Record Maintenance",
        detail: "Archive completed filings cleanly inside your document management system.",
      },
    ],
    software: ["Client-Provided Secretarial Platforms", "Document Management Portals", "Microsoft 365"],
    benefits: [
      "Fewer missed statutory filing deadlines across client portfolios",
      "Clean, centralised corporate records ready for due diligence or audit",
      "Reduced administrative load on partners and office managers",
      "Consistent compliance tracking across multi-entity groups",
    ],
    faqs: [
      {
        question: "Does this replace qualified local legal advice?",
        answer:
          "No. Axon provides administrative preparation and record-keeping support under the oversight of your onshore practice, company secretary or legal counsel. Legal opinions remain with qualified local advisers.",
      },
      {
        question: "Which jurisdictions can be supported?",
        answer:
          "Company secretarial administrative support is publicly referenced on Axon's Irish presence; applicability for UK or other jurisdictions is confirmed during initial consultation.",
      },
    ],
    jurisdictionNote:
      "Scope is strictly administrative and jurisdiction-specific. Confirm exact filing support for each region during your consultation.",
    relatedSlugs: ["year-end-accounts", "cpa-ca-practice-support", "audit-non-audit-support"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const SERVICE_CATEGORIES = [
  "All",
  "Core Accounting",
  "Tax & Compliance",
  "Payroll",
  "Practice Support",
  "Governance",
] as const;
