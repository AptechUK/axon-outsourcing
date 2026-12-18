import Link from "next/link";
import { Globe2, Mail, MapPin, Shield } from "lucide-react";
import { FOOTER_NAV, OFFICE_LOCATIONS, SITE_CONFIG } from "@/data/site-config";
import { AxonLogo } from "./AxonLogo";
import { Container } from "@/components/ui/primitives";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="axon-accent-bar h-[3px] w-full" aria-hidden="true" />

      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <AxonLogo tone="dark" />
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-slate-300">
              Global accounting, taxation, bookkeeping, payroll and back-office
              outsourcing partner serving practices and businesses across the UK,
              Ireland, US, Canada, Australia and India.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-[4px] border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">
              <Shield className="h-3.5 w-3.5 text-axon-green" aria-hidden="true" />
              <span>ISO &amp; GDPR credentials pending final edition sign-off</span>
            </div>
            <NewsletterForm />
          </div>

          {/* Services column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Services
            </h2>
            <ul className="mt-5 space-y-2.5 text-[14px]">
              {FOOTER_NAV.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="font-medium text-axon-yellow hover:underline"
                >
                  View all 10 services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Company
            </h2>
            <ul className="mt-5 space-y-2.5 text-[14px]">
              {FOOTER_NAV.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Global presence column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Global Presence
            </h2>
            <ul className="mt-5 space-y-4 text-[13.5px]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-axon-blue" aria-hidden="true" />
                <div>
                  <span className="block font-semibold text-white">Client Hubs</span>
                  <span className="text-slate-300">
                    London, UK · Dublin, Ireland
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-axon-green" aria-hidden="true" />
                <div>
                  <span className="block font-semibold text-white">Delivery Operations</span>
                  <span className="text-slate-300">
                    New Delhi &amp; Mumbai, India
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-axon-yellow" aria-hidden="true" />
                <div>
                  <span className="block font-semibold text-white">Business Enquiries</span>
                  <Link
                    href="/contact"
                    className="text-slate-300 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
                  >
                    Submit an enquiry
                  </Link>
                  <span className="mt-0.5 block text-xs text-slate-400">
                    UK: {OFFICE_LOCATIONS[0].email} · IE: {OFFICE_LOCATIONS[1].email}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-[13px] text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_NAV.legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
