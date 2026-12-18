import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid work email address.").max(160),
  company: z.string().trim().min(2, "Please enter your firm or company name.").max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  country: z.string().trim().min(2, "Please select a country or region.").max(80),
  serviceInterest: z
    .string()
    .trim()
    .min(2, "Please select a primary area of interest.")
    .max(120),
  organisationType: z
    .string()
    .trim()
    .min(2, "Please select your organisation type.")
    .max(100),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief summary of your requirements (at least 10 characters).")
    .max(3000),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you agree to our Privacy Policy so we can respond to your enquiry.",
    }),
  }),
  /** Honeypot anti-spam field — must remain empty */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  website: z.string().max(0).optional().or(z.literal("")),
});

export const SERVICE_INTEREST_OPTIONS = [
  "Accounting Outsourcing",
  "Bookkeeping Services",
  "Tax Outsourcing",
  "Payroll Outsourcing",
  "VAT Services",
  "Year-End Accounts",
  "CPA & CA Practice Support",
  "Dedicated Accounting Professional (DAP)",
  "Audit & Non-Audit Support",
  "Company Secretarial Services",
  "Multi-Service / Full Back-Office",
] as const;

export const COUNTRY_OPTIONS = [
  "United Kingdom",
  "Ireland",
  "United States",
  "Canada",
  "Australia",
  "India",
  "Other European Union",
  "Other International",
] as const;

export const ORGANISATION_TYPE_OPTIONS = [
  "Accounting Practice",
  "CPA / CA Firm",
  "Bookkeeping Firm",
  "Tax or Audit Practice",
  "SME / Growing Business",
  "Enterprise / Multi-Entity Group",
  "Professional-Services Organisation",
] as const;
