import Link from "next/link";
import { Github, Globe, Mail } from "lucide-react";
import { FOOTER_SECTIONS, SITE_META } from "@/data/site";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  return (
    <footer className="bg-alabaster border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-border-warm">
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <Link href="/" className="inline-flex items-center gap-2.5 text-ink hover:text-navy transition-colors">
                <BrandMark className="h-[18px] w-[18px] text-navy" />
                <span className="font-sans text-[17px] font-semibold tracking-[-0.02em]">
                  {SITE_META.brand}
                </span>
              </Link>
              <p className="text-[13.5px] leading-[1.6] text-ink-secondary max-w-[34ch]">
                {SITE_META.tagline}
              </p>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-forest-soft border border-[#bfd6cb] rounded-[2px]">
                <span className="h-1.5 w-1.5 rounded-full bg-forest shrink-0" aria-hidden="true" />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-forest">
                  {SITE_META.stageDetail}
                </span>
              </div>
            </div>

            <div className="pt-5 border-t border-border-warm space-y-2.5 text-[13px]">
              <a
                href={`mailto:${SITE_META.email}`}
                className="flex items-center gap-2.5 text-ink hover:text-navy transition-colors group"
              >
                <Mail className="h-3.5 w-3.5 text-ink-muted group-hover:text-navy shrink-0" aria-hidden="true" />
                <span className="editorial-link break-all">{SITE_META.email}</span>
              </a>
              <a
                href={`https://${SITE_META.domain}`}
                className="flex items-center gap-2.5 text-ink-secondary hover:text-navy transition-colors group"
              >
                <Globe className="h-3.5 w-3.5 text-ink-muted group-hover:text-navy shrink-0" aria-hidden="true" />
                <span>{SITE_META.domain}</span>
              </a>
              <a
                href={SITE_META.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-ink-secondary hover:text-navy transition-colors group"
              >
                <Github className="h-3.5 w-3.5 text-ink-muted group-hover:text-navy shrink-0" aria-hidden="true" />
                <span className="editorial-link">github.com/riponlol222/alphalens-ai</span>
              </a>
            </div>

            <dl className="pt-5 border-t border-border-warm grid grid-cols-2 gap-x-6 gap-y-3.5">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                  Founder
                </dt>
                <dd className="mt-0.5 text-[13px] font-medium text-ink">
                  {SITE_META.founder}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                  Target v1.0
                </dt>
                <dd className="mt-0.5 text-[13px] font-medium text-ink tabular-nums">
                  {SITE_META.targetRelease}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                  Operating Location
                </dt>
                <dd className="mt-0.5 text-[12.5px] leading-[1.5] text-ink-secondary">
                  {SITE_META.address}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8">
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
            © {new Date().getFullYear()} {SITE_META.brand}. Model specifications, infrastructure
            budgets, and future roadmap dates reflect active development targets pending dataset
            licensing, AWS quota approval, and applicable regulatory review. Nothing on this site
            constitutes investment advice or a solicitation to execute live trades.
          </p>
          <p className="font-mono text-[11px] whitespace-nowrap shrink-0">
            Updated {SITE_META.lastUpdated}
          </p>
        </div>
      </div>
    </footer>
  );
}
