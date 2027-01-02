export type VerificationStatus = "verified-public" | "pending-approval" | "placeholder";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface OfficeLocation {
  id: string;
  region: string;
  role: "Client Hub" | "Delivery Centre" | "Regional Presence";
  cityCountry: string;
  address: string;
  email: string;
  phone: string;
  status: VerificationStatus;
  note?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  category: "Management Standard" | "Data Protection" | "Association" | "Software Ecosystem";
  description: string;
  status: VerificationStatus;
  verificationNote: string;
}

export interface ProofStat {
  id: string;
  displayValue: string;
  label: string;
  detail: string;
  status: VerificationStatus;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | "Core Accounting"
    | "Tax & Compliance"
    | "Payroll"
    | "Practice Support"
    | "Governance";
  iconName:
    | "Calculator"
    | "BookOpen"
    | "Landmark"
    | "Users"
    | "Receipt"
    | "FileSpreadsheet"
    | "Building2"
    | "UserCheck"
    | "ShieldCheck"
    | "Briefcase";
  summary: string;
  heroSubtitle: string;
  overview: string[];
  whoNeedsIt: string[];
  deliverables: string[];
  engagementApproach: { title: string; detail: string }[];
  software: string[];
  benefits: string[];
  faqs: FAQItem[];
  jurisdictionNote: string;
  relatedSlugs: string[];
}

export interface SegmentItem {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  heroLead: string;
  challenges: { title: string; description: string }[];
  howAxonHelps: { title: string; description: string }[];
  recommendedModels: string[];
  relevantServiceSlugs: string[];
  outcomes: string[];
  faqs: FAQItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  bio: string;
  focusAreas: string[];
  linkedInUrl?: string;
  photoPath?: string;
  photoPosition?: string;
  status: VerificationStatus;
  verificationNote: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  category:
    | "Outsourcing Strategy"
    | "Practice Management"
    | "Security & Governance"
    | "Accounting Technology"
    | "Compliance Operations"
    | "Global Delivery";
  publishedDate: string;
  readTime: string;
  excerpt: string;
  author: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  keyTakeaways: string[];
}

export interface WorkflowStage {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
  activities: string[];
}
