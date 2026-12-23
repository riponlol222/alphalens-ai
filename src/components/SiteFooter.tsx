import Link from "next/link";
import { FOOTER_SECTIONS, SITE_META } from "@/data/site";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  return (
    <footer className="bg-alabaster border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-border-warm">
          <div className="lg:col-span-3 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-ink">
              <BrandMark className="h-[18px] w-[18px] text-navy" />
              <span className="font-sans text-[16px] font-semibold tracking-[-0.02em]">
                {SITE_META.brand}
              </span>
            </Link>
            <p className="text-[13.5px] leading-[1.6] text-ink-secondary max-w-[28ch]">
              {SITE_META.tagline}
            </p>
            <dl className="space-y-1.5 font-mono text-[11px] text-ink-muted">
              <div>
                <dt className="inline">Founder: </dt>
                <dd className="inline text-ink-secondary">{SITE_META.founder}</dd>
              </div>
              <div>
                <dt className="inline">Address: </dt>
                <dd className="inline text-ink-secondary">{SITE_META.address}</dd>
              </div>
              <div>
                <dt className="inline">Stage: </dt>
                <dd className="inline text-ink-secondary">{SITE_META.stageDetail}</dd>
              </div>
              <div>
                <dt className="inline">Target v1.0: </dt>
                <dd className="inline text-ink-secondary">{SITE_META.targetRelease}</dd>
              </div>
              <div>
                <dt className="inline">Email: </dt>
                <dd className="inline">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="text-navy hover:underline break-all"
                  >
                    {SITE_META.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="inline">Domain: </dt>
                <dd className="inline text-ink-secondary">{SITE_META.domain}</dd>
              </div>
              <div>
                <dt className="inline">GitHub: </dt>
                <dd className="inline">
                  <a
                    href={SITE_META.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy hover:underline break-all"
                  >
                    riponlol222/alphalens-ai
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-x-6 gap-y-8">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.heading}>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-3">
                  {section.heading}
                </h2>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[13.5px] text-ink-secondary hover:text-navy transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4 text-[12px] leading-[1.6] text-ink-muted">
          <p className="max-w-[78ch]">
            Pre-launch disclosure: All model names, parameter sizes, infrastructure budgets, and
            release dates published on this site represent proposed planning targets pending
            verification, dataset licensing, AWS quota approval, and applicable regulatory review.
            Nothing on this site constitutes investment advice or a solicitation to execute live
            trades.
          </p>
          <p className="font-mono text-[11px] whitespace-nowrap shrink-0">
            Updated {SITE_META.lastUpdated}
          </p>
        </div>
      </div>
    </footer>
  );
}
