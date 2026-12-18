import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Container, JsonLd } from "@/components/ui/primitives";
import { PageHeader } from "@/components/sections/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { INSIGHTS, getInsightBySlug } from "@/data/insights";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(isoDate));
}

export async function generateStaticParams() {
  return INSIGHTS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const related = INSIGHTS.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          title: article.title,
          description: article.excerpt,
          path: `/insights/${article.slug}`,
          publishedDate: article.publishedDate,
          author: article.author,
        })}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.category },
        ]}
        eyebrow={`${article.category} · ${article.readTime}`}
        title={article.title}
        description={article.excerpt}
      >
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
          <span>By {article.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedDate}>
            Published {formatDate(article.publishedDate)}
          </time>
        </div>
      </PageHeader>

      <article className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Article body */}
            <div className="max-w-3xl space-y-10 lg:col-span-8">
              <div className="rounded-[6px] border border-axon-blue/20 bg-axon-blue-soft/55 p-6">
                <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-axon-blue">
                  Key Takeaways
                </h2>
                <ul className="mt-3.5 space-y-2.5 text-[14.5px] text-navy-900">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-axon-green-dark"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 32)}
                      className="text-[16px] leading-[1.78] text-body"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="space-y-2.5 pt-2 text-[15.5px] leading-relaxed text-body">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-axon-blue"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <div className="border-t border-line pt-8">
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 font-display text-sm font-semibold text-axon-blue hover:text-axon-blue-dark"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to all Insights
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-[6px] border border-line bg-surface p-6">
                <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  On This Page
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-navy-900">
                  {article.sections.map((sec) => (
                    <li key={sec.heading} className="leading-snug">
                      {sec.heading}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[6px] border border-line bg-navy-900 p-6 text-white">
                <h2 className="font-display text-lg font-bold">
                  Discussing this topic internally?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Speak with our team confidentially about structuring outsourcing
                  for your practice or finance department.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 rounded-[4px] bg-axon-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-axon-blue-dark"
                >
                  Contact Axon
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-xl font-bold text-navy-900">
            Further Reading
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group rounded-[6px] border border-line bg-white p-6 transition-colors hover:border-axon-blue/45"
              >
                <span className="text-xs font-semibold text-axon-blue">
                  {item.category}
                </span>
                <h3 className="mt-2 font-display text-[16px] font-bold text-navy-900 group-hover:text-axon-blue">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  {item.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
