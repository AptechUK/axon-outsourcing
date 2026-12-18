import { Container } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Cookie Notice (Draft)",
  description: "Draft Cookie Notice for Axon Outsourcing pending analytics and legal sign-off.",
  path: "/legal/cookie-notice",
  noIndex: true,
});

export default function CookieNoticePage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cookie Notice" },
        ]}
        eyebrow="Legal — Draft Pending Counsel Sign-Off"
        title="Cookie Notice"
        description="Placeholder notice summarising cookie usage. Update this document if analytics, consent banners or third-party scheduling embeds are enabled."
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-6 text-[15px] leading-relaxed text-body">
          <p>
            By default, this Next.js application does not load advertising trackers or third-party analytics cookies.
          </p>
          <p>
            If analytics (such as GA4 or privacy-first alternatives), CRM tracking or external calendar embeds are added prior to launch, update this notice and deploy an appropriate consent mechanism for UK and EU visitors.
          </p>
        </Container>
      </section>
    </>
  );
}
