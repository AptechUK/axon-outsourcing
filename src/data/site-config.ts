import type {
  CertificationItem,
  NavItem,
  OfficeLocation,
  ProofStat,
} from "@/types";

export const SITE_CONFIG = {
  name: "Axon Outsourcing",
  legalEntityNote:
    "Axon Outsourcing (confirm exact legal entity names per jurisdiction prior to launch)",
  domain: "https://axonoutsourcing.com",
  tagline: "Your Global Partner in Accounting & Finance Outsourcing",
  shortDescription:
    "Accounting, taxation, bookkeeping, payroll and back-office outsourcing for accounting practices, growing businesses and international finance teams.",
  defaultLocale: "en_GB",
  marketsServed: [
    "United Kingdom",
    "Ireland",
    "United States",
    "Canada",
    "Australia",
    "Europe",
    "Middle East",
  ],
  brand: {
    logoPath: "/brand/axon-logo.png",
    logoAlt: "Axon Outsourcing",
    logoWidth: 300,
    logoHeight: 95,
    /**
     * Exact colours sampled directly from the official uploaded logo
     * (public/brand/axon-logo.png).
     */
    palette: {
      blue: "#0074B9",
      green: "#00A658",
      yellow: "#FBE016",
      ink: "#161817",
    },
  },
  contact: {
    /**
     * PENDING APPROVAL: Confirm the single canonical global email and
     * telephone number to feature across axonoutsourcing.com.
     */
    globalEmail: "info@axonoutsourcing.com",
    globalEmailPlaceholder: "",
    responseTimePromise: "We aim to respond to all business enquiries within one working day.",
    bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
    socialLinks: {
      linkedin: "", // Add official verified LinkedIn company URL
      x: "",
      facebook: "",
    },
  },
  /**
   * Toggle strictly controlled by management sign-off.
   * When false, public UI displays transparent governance & scope
   * statements rather than unverified numerical claims or sample quotes.
   */
  publishFlags: {
    showUnverifiedStats: false,
    showSampleTestimonials: false,
    showClientLogos: false,
    showComplimentaryWorkSampleOffer: false, // Confirm terms of the 15-hour trial mentioned in mockup
    showVerificationNotesInDev: process.env.NODE_ENV !== "production",
  },
} as const;

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Accounting Outsourcing",
        href: "/services/accounting-outsourcing",
        description: "End-to-end management and financial accounting support",
      },
      {
        label: "Bookkeeping Services",
        href: "/services/bookkeeping-services",
        description: "Day-to-day ledgers, reconciliations and control accounts",
      },
      {
        label: "Tax Outsourcing",
        href: "/services/tax-outsourcing",
        description: "Corporate and personal tax return preparation support",
      },
      {
        label: "Payroll Outsourcing",
        href: "/services/payroll-outsourcing",
        description: "Accurate, deadline-driven payroll processing",
      },
      {
        label: "VAT Services",
        href: "/services/vat-services",
        description: "VAT reconciliations, return preparation and filing support",
      },
      {
        label: "Year-End Accounts",
        href: "/services/year-end-accounts",
        description: "Structured working papers and statutory accounts prep",
      },
      {
        label: "CPA & CA Practice Support",
        href: "/services/cpa-ca-practice-support",
        description: "White-label back-office delivery for accountancy practices",
      },
      {
        label: "Dedicated Accounting Professional",
        href: "/services/dedicated-accounting-professional",
        description: "Full-time embedded talent aligned to your firm's tools",
      },
      {
        label: "Audit & Non-Audit Support",
        href: "/services/audit-non-audit-support",
        description: "Structured audit files and non-audit working papers",
      },
      {
        label: "Company Secretarial Services",
        href: "/services/company-secretarial-services",
        description: "Statutory registers, filings and governance administration",
      },
    ],
  },
  {
    label: "Who We Help",
    href: "/who-we-help",
    children: [
      {
        label: "Accounting Practices",
        href: "/who-we-help/accounting-practices",
        description: "Scale capacity and protect deadlines during peak seasons",
      },
      {
        label: "CPA & CA Firms",
        href: "/who-we-help/cpa-ca-firms",
        description: "White-label compliance and dedicated offshore teams",
      },
      {
        label: "SMEs & Growing Businesses",
        href: "/who-we-help/smes-growing-businesses",
        description: "Reliable finance operations without heavy hiring overhead",
      },
      {
        label: "Enterprises",
        href: "/who-we-help/enterprises",
        description: "Standardised multi-entity finance and reporting execution",
      },
    ],
  },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_NAV = {
  services: [
    { label: "Accounting Outsourcing", href: "/services/accounting-outsourcing" },
    { label: "Bookkeeping Services", href: "/services/bookkeeping-services" },
    { label: "Tax Outsourcing", href: "/services/tax-outsourcing" },
    { label: "Payroll Outsourcing", href: "/services/payroll-outsourcing" },
    { label: "VAT Services", href: "/services/vat-services" },
    { label: "Year-End Accounts", href: "/services/year-end-accounts" },
    { label: "CPA & CA Practice Support", href: "/services/cpa-ca-practice-support" },
    { label: "Dedicated Accounting Professional", href: "/services/dedicated-accounting-professional" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Who We Help", href: "/who-we-help" },
    { label: "How We Work", href: "/how-we-work" },
    { label: "Security & Compliance", href: "/security-compliance" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/legal/privacy-policy" },
    { label: "Terms of Service", href: "/legal/terms-of-service" },
    { label: "Cookie Notice", href: "/legal/cookie-notice" },
  ],
};

/**
 * Office locations compiled strictly from public references + mockup.
 * Every entry is marked pending management confirmation before live launch.
 */
export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "uk",
    region: "United Kingdom",
    role: "Client Hub",
    cityCountry: "London, United Kingdom",
    address: "199 Field End Road, Eastcote, Pinner, HA5 1QZ, London",
    email: "info@axonoutsourcing.co.uk",
    phone: "+44 207 096 0082",
    status: "pending-approval",
    note: "Source: axonoutsourcing.co.uk public listing — confirm current registered address, phone and email.",
  },
  {
    id: "ie",
    region: "Ireland",
    role: "Client Hub",
    cityCountry: "Dublin, Ireland",
    address: "[Confirm exact approved street address — Dublin / Newbridge]",
    email: "info@axonoutsourcing.ie",
    phone: "+353 1 556 3639",
    status: "pending-approval",
    note: "Source: axonoutsourcing.ie public listing (also references +353 899 727 406) — confirm address and primary number.",
  },
  {
    id: "in-delhi",
    region: "India",
    role: "Delivery Centre",
    cityCountry: "New Delhi, India",
    address: "Plot No. 13, Block-DP, Pitampura, Maurya Enclave, New Delhi – 110034",
    email: "[Confirm India operations email]",
    phone: "[Confirm India operations telephone]",
    status: "pending-approval",
    note: "Source: public Indian corporate registry filing — confirm whether this or production office address should be displayed.",
  },
  {
    id: "in-mumbai",
    region: "India",
    role: "Delivery Centre",
    cityCountry: "Mumbai, India",
    address: "[Confirm Mumbai delivery centre street address]",
    email: "[Confirm Mumbai operations email]",
    phone: "[Confirm Mumbai operations telephone]",
    status: "pending-approval",
    note: "Referenced in public press and supplied mockup — confirm active operational status and street address.",
  },
];

/**
 * Operational metrics from supplied mockup and public press.
 * Held behind verification gates (not displayed as live fact until approved).
 */
export const OPERATIONAL_STATS_PENDING_VERIFICATION: ProofStat[] = [
  {
    id: "headcount",
    displayValue: "[Pending confirmation]",
    label: "Qualified & Trained Professionals",
    detail:
      "Mockup lists 75+ CA/CPA/ACCA qualified staff; public press cites 250+ total staff / 150+ qualified accountants.",
    status: "pending-approval",
  },
  {
    id: "year-end",
    displayValue: "[Pending confirmation]",
    label: "Year-End Accounts & Firms Served",
    detail:
      "Mockup hero cites '1,200+ firms served annually' while stats band cites '1,200+ year-end companies annually'.",
    status: "pending-approval",
  },
  {
    id: "payslips",
    displayValue: "[Pending confirmation]",
    label: "Monthly Payslips Processed",
    detail: "Mockup cites '5K+ payslips processed monthly'. Confirm current audited volume.",
    status: "pending-approval",
  },
  {
    id: "vat",
    displayValue: "[Pending confirmation]",
    label: "Annual Bookkeeping & VAT Filings",
    detail: "Mockup cites '1,000+ bookkeeping / VAT returns annually'. Confirm current volume.",
    status: "pending-approval",
  },
];

export const CERTIFICATIONS_AND_STANDARDS: CertificationItem[] = [
  {
    id: "iso-27001",
    title: "ISO/IEC 27001",
    category: "Management Standard",
    description:
      "Information Security Management System (ISMS) framework governing client data protection, access control and operational confidentiality.",
    status: "pending-approval",
    verificationNote:
      "Public sites and mockup list ISO 27001:2013. Confirm transition status to ISO/IEC 27001:2022 and certificate number before quoting edition year.",
  },
  {
    id: "iso-9001",
    title: "ISO 9001:2015",
    category: "Management Standard",
    description:
      "Quality Management System supporting consistent documented workflows, review stages and continuous process improvement.",
    status: "pending-approval",
    verificationNote:
      "Cited on axonoutsourcing.ie, axonoutsourcing.co.uk and mockup. Confirm current valid certificate number and renewal date.",
  },
  {
    id: "gdpr",
    title: "UK & EU GDPR Aligned",
    category: "Data Protection",
    description:
      "Processes, confidentiality commitments and technical safeguards structured to support client obligations under UK GDPR and EU GDPR.",
    status: "verified-public",
    verificationNote:
      "Publicly referenced on UK and IE sites. Confirm Data Processing Agreement (DPA) wording and DPO contact details with legal counsel.",
  },
  {
    id: "nasscom",
    title: "NASSCOM Membership",
    category: "Association",
    description: "Industry association membership cited in historical company materials.",
    status: "pending-approval",
    verificationNote:
      "Confirm active current membership status and trademark usage approval before displaying logo.",
  },
  {
    id: "ipa",
    title: "IPA / Professional Bodies",
    category: "Association",
    description: "Professional accountancy body affiliations held by firm leadership.",
    status: "pending-approval",
    verificationNote:
      "Confirm exact current leadership memberships (ICAI, CPA Ireland, IPA) and badge usage rules.",
  },
];

export const SOFTWARE_ECOSYSTEM = [
  {
    category: "Cloud Accounting & Bookkeeping",
    note: "Integrated directly within your firm's existing ledger environment.",
    tools: ["Xero", "QuickBooks Online", "Sage Business Cloud", "Sage 50", "Surf Accounts"],
  },
  {
    category: "Accounts Production & Tax",
    note: "Working papers and compliance preparation tailored to practice templates.",
    tools: ["IRIS", "CCH", "Caseware", "ROS (Ireland)", "iXBRL Tagging Tools"],
  },
  {
    category: "Payroll Platforms",
    note: "Structured payroll processing with reconciliation and exception reporting.",
    tools: ["BrightPay", "Moneysoft", "Sage Payroll", "QuickBooks Payroll"],
  },
  {
    category: "Document Capture & Workflow",
    note: "Digital source-document handling and audit-ready record trails.",
    tools: ["Dext (Receipt Bank)", "AutoEntry", "Secure Cloud Portals"],
  },
];

export const MARKETS_OVERVIEW = [
  {
    code: "UK",
    name: "United Kingdom",
    role: "Client Market & Office Hub",
    focus: "Accounting practices, bookkeeping firms, tax, payroll, VAT and year-end accounts.",
  },
  {
    code: "IE",
    name: "Ireland",
    role: "Client Market & Office Hub",
    focus: "Irish accountancy practices, FRS 102/105 accounts, ROS tax filings, payroll and audit support.",
  },
  {
    code: "US",
    name: "United States",
    role: "International Client Market",
    focus: "CPA firm back-office support, bookkeeping and delegated accounting workflows.",
  },
  {
    code: "CA",
    name: "Canada",
    role: "International Client Market",
    focus: "Accounting practice capacity, bookkeeping, financial reporting and dedicated staff.",
  },
  {
    code: "AU",
    name: "Australia",
    role: "International Client Market",
    focus: "Remote bookkeeping, cloud accounting support and scalable practice capacity.",
  },
  {
    code: "EU",
    name: "Europe",
    role: "International Client Market",
    focus: "Accounting and finance outsourcing support for practices and businesses across European markets.",
  },
  {
    code: "ME",
    name: "Middle East",
    role: "International Client Market",
    focus: "Outsourced accounting and finance support for businesses and professional practices across the Middle East.",
  },
];
