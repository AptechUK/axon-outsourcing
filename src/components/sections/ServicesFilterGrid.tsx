"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { cn } from "@/components/ui/primitives";

export function ServicesFilterGrid() {
  const [selected, setSelected] = useState<string>("All");

  const filtered =
    selected === "All"
      ? SERVICES
      : SERVICES.filter((service) => service.category === selected);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter services by category"
        className="flex flex-wrap gap-2"
      >
        {SERVICE_CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(category)}
              className={cn(
                "rounded-[4px] border px-4 py-2 text-[13px] font-semibold transition-colors",
                active
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-line-strong bg-white text-body hover:border-axon-blue hover:text-axon-blue"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group flex flex-col justify-between rounded-[6px] border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-axon-blue/50 hover:shadow-[0_16px_34px_-20px_rgba(11,26,46,0.2)]"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[5px] bg-axon-blue-soft text-axon-blue transition-colors group-hover:bg-axon-blue group-hover:text-white">
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </div>
                <span className="rounded-[3px] bg-surface px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                  {service.category}
                </span>
              </div>

              <h2 className="mt-5 font-display text-[19px] font-bold text-navy-900 group-hover:text-axon-blue">
                {service.title}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-body">
                {service.summary}
              </p>

              <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-[13px] text-muted">
                {service.deliverables.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-axon-green" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <span className="mt-6 inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-axon-blue group-hover:text-axon-green-dark">
              Explore service
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
