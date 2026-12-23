import type { Metadata } from "next";
import Link from "next/link";
import { SITE_META } from "@/data/site";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Contact",
  description: "Founder contact location and pending corporate configuration details for AlphaLens AI.",
};

const CHANNELS = [
  { label: "Founder", value: SITE_META.founder, status: "Verified", href: undefined as string | undefined },
  { label: "Business email", value: SITE_META.email, status: "Verified", href: `mailto:${SITE_META.email}` },
  { label: "Domain", value: SITE_META.domain, status: "Verified", href: `https://${SITE_META.domain}` },
  { label: "GitHub repository", value: "github.com/riponlol222/alphalens-ai", status: "Verified", href: SITE_META.github },
  { label: "Address", value: SITE_META.address, status: "Verified", href: undefined as string | undefined },
  { label: "Entity registration ID", value: "Pending incorporation confirmation", status: "Pending", href: undefined as string | undefined },
  { label: "AWS Activate & cloud review", value: "See /about for draft technical brief", status: "Available", href: "/about" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Business · Contact"
        title="Contact & institutional inquiries"
        lead="Reach AlphaLens AI directly via custom-domain email for research collaboration, dataset licensing, or cloud infrastructure review. Formal entity incorporation records remain pending."
        status="Direct email active"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Business" }, { label: "Contact" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="max-w-[78ch] border border-border rounded-[2px] divide-y divide-border-subtle">
          {CHANNELS.map((ch) => (
            <div key={ch.label} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                  {ch.label}
                </p>
                {ch.href ? (
                  <a
                    href={ch.href}
                    className="mt-1 inline-block text-[14.5px] font-medium text-navy editorial-link"
                  >
                    {ch.value}
                  </a>
                ) : (
                  <p className="mt-1 text-[14.5px] font-medium text-ink">{ch.value}</p>
                )}
              </div>
              <StatusBadge tone={ch.status === "Available" || ch.status === "Verified" ? "forest" : "neutral"}>
                {ch.status}
              </StatusBadge>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-5 text-[14px] font-medium">
          <Link href="/early-access" className="editorial-link text-ink">
            Use local early-access brief builder →
          </Link>
          <Link href="/achievements" className="editorial-link text-ink">
            Track verification status →
          </Link>
        </div>
      </SectionBand>
    </>
  );
}
