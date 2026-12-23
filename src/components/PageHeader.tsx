import Link from "next/link";
import { StatusBadge } from "./StatusBadge";

interface Breadcrumb {
  label: string;
  href?: string;
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  status,
  breadcrumbs,
  surface = "alabaster",
  meta,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  status?: string;
  breadcrumbs?: Breadcrumb[];
  surface?: "paper" | "alabaster";
  meta?: { label: string; value: string }[];
}) {
  const bg = surface === "paper" ? "bg-paper" : "bg-alabaster";

  return (
    <header className={`${bg} border-b border-border`}>
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-navy transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-ink-secondary">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-ink-muted">
            {eyebrow}
          </p>
          {status && <StatusBadge>{status}</StatusBadge>}
        </div>

        <h1 className="font-serif text-[clamp(2rem,3.6vw,2.9rem)] font-normal leading-[1.12] tracking-[-0.02em] text-ink max-w-[26ch]">
          {title}
        </h1>

        <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-ink-secondary max-w-[66ch]">
          {lead}
        </p>

        {meta && meta.length > 0 && (
          <dl className="mt-8 pt-6 border-t border-border-warm grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </header>
  );
}
