import { Container } from "@/components/ui/primitives";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-14 text-white sm:py-20">
      <div className="bg-ledger-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-80 w-80 rounded-full bg-axon-blue/20 blur-[100px]"
      />
      <Container className="relative">
        <Breadcrumbs items={breadcrumbs} tone="dark" className="mb-6" />
        <div className="max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-axon-yellow">
            <span className="h-[2px] w-6 bg-axon-yellow" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-[-0.028em] text-white sm:text-[2.75rem]">
            {title}
          </h1>
          <p className="mt-5 text-[16.5px] leading-relaxed text-slate-200 sm:text-[17.5px]">
            {description}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
