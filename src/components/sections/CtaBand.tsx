import { Container } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  eyebrow = "Start a Conversation",
  title = "Ready to strengthen your accounting and finance capacity?",
  description = "Speak with our team confidentially about your workflows, software environment and upcoming deadlines — with zero obligation.",
  primaryLabel = "Discuss Your Requirements",
  primaryHref = "/contact",
  secondaryLabel = "Explore How We Work",
  secondaryHref = "/how-we-work",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-20">
      <div className="bg-ledger-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-axon-green/18 blur-[90px]"
      />
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-axon-yellow">
              <span className="h-[2px] w-6 bg-axon-yellow" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[2.15rem]">
              {title}
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-slate-300">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <ButtonLink href={primaryHref} variant="primary" size="lg">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={secondaryHref} variant="outline-light" size="lg">
              {secondaryLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
