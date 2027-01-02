import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { LeaderProfile } from "@/types";

function LinkedInIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function LeadershipCard({
  leader,
  variant = "home",
}: {
  leader: LeaderProfile;
  variant?: "home" | "about";
}) {
  const hasLinkedIn = Boolean(leader.linkedInUrl && leader.linkedInUrl.trim().length > 0);

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[8px] border border-line border-t-[3px] border-t-navy-900 bg-white transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(11,26,46,0.22)] sm:flex-row ${
        variant === "about" ? "shadow-[0_10px_28px_-22px_rgba(11,26,46,0.16)]" : ""
      }`}
    >
      {/* Portrait panel — pure, unaltered approved photograph in a balanced 4:5 portrait frame */}
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-navy-950 sm:aspect-auto sm:w-[256px] lg:w-[272px]">
        {leader.photoPath ? (
          <Image
            src={leader.photoPath}
            alt={`Portrait of ${leader.name}, ${leader.role} at Axon Outsourcing`}
            fill
            sizes="(max-width: 640px) 100vw, 272px"
            style={{ objectPosition: leader.photoPosition ?? "50% 15%" }}
            className="object-cover"
          />
        ) : (
          <div
            className="flex h-full min-h-[260px] w-full items-center justify-center bg-navy-900 font-display text-2xl font-bold text-white/80"
            aria-hidden="true"
          >
            {leader.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)}
          </div>
        )}
      </div>

      {/* Editorial profile content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900/75">
            <span
              className="inline-block h-[2px] w-5 bg-axon-yellow-deep"
              aria-hidden="true"
            />
            {leader.role}
          </p>

          <h3 className="mt-1.5 font-display text-[22px] font-bold leading-snug tracking-[-0.02em] text-navy-900">
            {leader.name}
          </h3>

          {leader.credentials ? (
            <p className="mt-0.5 text-[12px] font-medium text-muted">
              {leader.credentials}
            </p>
          ) : null}

          <p className="mt-3 text-[13.5px] leading-[1.62] text-body">
            {leader.bio}
          </p>

          <div className="mt-4 border-t border-line pt-3.5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
              Focus Areas
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {leader.focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-[3px] border border-line bg-surface px-2 py-0.5 text-[11.5px] font-medium text-navy-900/85"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-3.5">
          {hasLinkedIn ? (
            <a
              href={leader.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${leader.name}'s LinkedIn profile (opens in a new tab)`}
              className="inline-flex items-center gap-2 rounded-[4px] border border-line-strong bg-white px-3.5 py-2 text-[12.5px] font-semibold text-navy-900 transition-colors duration-150 hover:border-navy-900 hover:bg-navy-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-xs text-muted">
              <LinkedInIcon className="h-3.5 w-3.5 text-slate-400" />
              <span>LinkedIn profile pending confirmation</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
