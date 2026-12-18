"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { INSIGHTS, INSIGHT_CATEGORIES } from "@/data/insights";
import { cn } from "@/components/ui/primitives";

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));
}

export function InsightsFilterGrid() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INSIGHTS.filter((article) => {
      const matchesCategory = category === "All" || article.category === category;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter articles by topic"
          className="flex flex-wrap gap-2"
        >
          {INSIGHT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-[4px] border px-3.5 py-1.5 text-[13px] font-semibold transition-colors",
                  active
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-line-strong bg-white text-body hover:border-axon-blue hover:text-axon-blue"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="insights-search" className="sr-only">
            Search insights articles
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="insights-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search insights…"
            className="w-full rounded-[4px] border border-line-strong bg-white py-2 pl-9 pr-3 text-sm text-ink placeholder:text-slate-400 focus:border-axon-blue focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[8px] border border-line bg-white p-10 text-center">
          <p className="font-display text-lg font-semibold text-navy-900">
            No articles matched your filter.
          </p>
          <p className="mt-2 text-sm text-muted">
            Try clearing your search term or selecting a different topic.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-4 rounded-[4px] bg-axon-blue px-4 py-2 text-xs font-semibold text-white hover:bg-axon-blue-dark"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group flex flex-col justify-between rounded-[6px] border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-axon-blue/45 hover:shadow-[0_14px_30px_-20px_rgba(11,26,46,0.2)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-muted">
                  <span className="font-semibold text-axon-blue">{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-3 font-display text-[18px] font-bold leading-snug text-navy-900 group-hover:text-axon-blue">
                  {article.title}
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-body">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs">
                <time dateTime={article.publishedDate} className="text-muted">
                  {formatDate(article.publishedDate)}
                </time>
                <span className="inline-flex items-center gap-1 font-semibold text-navy-900 group-hover:text-axon-blue">
                  Read article
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
