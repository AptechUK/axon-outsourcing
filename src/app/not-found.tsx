import { Container } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-axon-blue">
          404 — Page Not Found
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
          The page you are looking for could not be found.
        </h1>
        <p className="mt-4 text-[15.5px] text-body">
          It may have moved or the URL may be incorrect. Return to our homepage
          or browse our core outsourcing services.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <ButtonLink href="/" variant="primary" size="md">
            Return Home
          </ButtonLink>
          <ButtonLink href="/services" variant="outline-dark" size="md">
            Explore Services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
