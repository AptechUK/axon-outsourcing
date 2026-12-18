import { Globe2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { OFFICE_LOCATIONS, SITE_CONFIG } from "@/data/site-config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact Axon Outsourcing to discuss accounting, bookkeeping, tax, payroll, VAT, year-end accounts or dedicated professional requirements.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        eyebrow="Contact Axon Outsourcing"
        title="Start a confidential conversation about your requirements."
        description={SITE_CONFIG.contact.responseTimePromise}
      />

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left column: verified/flagged office info */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <SectionHeading
                  eyebrow="Global Offices"
                  title="International client hubs & delivery centres."
                  description="All office details listed below originate from public company records and await final management sign-off for axonoutsourcing.com."
                />
              </div>

              <div className="space-y-4">
                {OFFICE_LOCATIONS.map((office) => (
                  <div
                    key={office.id}
                    className="rounded-[6px] border border-line bg-white p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-axon-blue">
                          {office.role === "Delivery Centre" ? (
                            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {office.role}
                        </p>
                        <h2 className="mt-1 font-display text-[17px] font-bold text-navy-900">
                          {office.cityCountry}
                        </h2>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-[3px] border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10.5px] font-medium text-amber-900">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        Confirm
                      </span>
                    </div>

                    <p className="mt-2.5 text-[13.5px] text-body">{office.address}</p>

                    <div className="mt-3 space-y-1 text-[13px] text-muted">
                      <p className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-axon-blue" aria-hidden="true" />
                        <span>{office.email}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-axon-green-dark" aria-hidden="true" />
                        <span>{office.phone}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: real validated, integration-ready enquiry form */}
            <div className="lg:col-span-7">
              <ContactForm defaultService={service || ""} />

              {SITE_CONFIG.contact.bookingUrl ? (
                <div className="mt-6 rounded-[6px] border border-line bg-white p-6">
                  <h3 className="font-display text-base font-bold text-navy-900">
                    Prefer to schedule a call directly?
                  </h3>
                  <p className="mt-1 text-sm text-body">
                    Select an available time via our verified booking calendar.
                  </p>
                  <a
                    href={SITE_CONFIG.contact.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center rounded-[4px] bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                  >
                    Open Booking Calendar ↗
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
