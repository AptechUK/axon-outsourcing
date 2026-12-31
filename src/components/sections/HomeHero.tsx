import Link from "next/link";
import { ArrowRight, Globe2, ShieldCheck, Layers, Clock } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MARKETS_OVERVIEW } from "@/data/site-config";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      {/* Architectural ledger grid + subtle official-brand radial atmosphere */}
      <div className="bg-ledger-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-32 h-[520px] w-[520px] rounded-full bg-axon-blue/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/4 h-[380px] w-[380px] rounded-full bg-axon-green/12 blur-[120px]"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial positioning */}
          <div className="animate-fade-rise lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-axon-yellow">
              <span className="inline-block h-[2px] w-7 bg-axon-yellow" aria-hidden="true" />
              Global Accounting &amp; Finance Outsourcing
            </p>

            <h1 className="mt-6 font-display text-[2.4rem] font-bold leading-[1.09] tracking-[-0.03em] text-white sm:text-[3.1rem] lg:text-[3.5rem]">
              Your Global Partner in Accounting &amp; Finance Outsourcing.
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-[1.68] text-slate-200 sm:text-[18px]">
              Helping accounting practices, finance leaders and growing businesses
              deliver more through qualified professionals, structured processes
              and scalable outsourcing solutions.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Discuss Your Requirements
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" variant="outline-light" size="lg">
                Explore Our Services
              </ButtonLink>
            </div>

            {/* Verified qualitative capability strip (zero unverified figures) */}
            <dl className="mt-12 grid max-w-xl grid-cols-1 gap-5 border-t border-white/15 pt-7 sm:grid-cols-3">
              <div>
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  <Globe2 className="h-3.5 w-3.5 text-axon-green" aria-hidden="true" />
                  Global Reach
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-white">
                  UK, IE, US, CA, AU &amp; IN
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-axon-blue" aria-hidden="true" />
                  Full Scope
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-white">
                  10 core outsourcing lines
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-axon-yellow" aria-hidden="true" />
                  Governance
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-white">
                  NDA &amp; controlled access
                </dd>
              </div>
            </dl>
          </div>

          {/* Right distinctive architectural delivery matrix (no fake booking slots!) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[8px] border border-white/15 bg-navy-800/80 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.55)]">
              <div className="axon-accent-bar h-[3px] w-full" aria-hidden="true" />

              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-axon-yellow">
                      Global Delivery Architecture
                    </p>
                    <p className="mt-1 font-display text-[17px] font-semibold text-white">
                      Cross-Border Practice &amp; Finance Support
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-axon-green/40 bg-axon-green/15 px-3 py-1 text-[11px] font-semibold text-emerald-200">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-axon-green" aria-hidden="true" />
                    {MARKETS_OVERVIEW.length} Markets
                  </span>
                </div>

                {/* Connected corridor visual */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {MARKETS_OVERVIEW.map((market, idx) => {
                    const isLastSingle =
                      MARKETS_OVERVIEW.length % 3 === 1 &&
                      idx === MARKETS_OVERVIEW.length - 1;
                    return (
                      <div
                        key={market.code}
                        className={`rounded-[6px] border border-white/10 bg-navy-900/75 px-3 py-3 ${
                          isLastSingle
                            ? "col-span-2 flex items-center justify-between gap-3 sm:col-span-3"
                            : ""
                        }`}
                      >
                        <span className="block font-display text-sm font-bold text-white">
                          {market.code}
                        </span>
                        <span
                          className={`block text-[11.5px] leading-snug text-slate-300 ${
                            isLastSingle ? "text-right" : "mt-0.5"
                          }`}
                        >
                          {market.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Engagement modes */}
                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Engagement Models
                  </p>
                  <div className="flex items-center justify-between rounded-[6px] border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[13px]">
                    <span className="font-medium text-white">White-Label Practice Support</span>
                    <span className="text-xs text-slate-300">CPA &amp; CA Firms</span>
                  </div>
                  <div className="flex items-center justify-between rounded-[6px] border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[13px]">
                    <span className="font-medium text-white">Dedicated Professional (DAP)</span>
                    <span className="text-xs text-slate-300">Full-Time Seat</span>
                  </div>
                  <div className="flex items-center justify-between rounded-[6px] border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[13px]">
                    <span className="font-medium text-white">Managed Finance Workflows</span>
                    <span className="text-xs text-slate-300">SMEs &amp; Groups</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-axon-blue" aria-hidden="true" />
                    Overlap windows agreed by region
                  </span>
                  <Link
                    href="/how-we-work"
                    className="font-semibold text-white underline decoration-axon-blue underline-offset-4 hover:text-axon-yellow"
                  >
                    Our methodology →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
