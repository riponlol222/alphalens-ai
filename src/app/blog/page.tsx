import type { Metadata } from "next";
import { BLOG_ENTRIES } from "@/data/development";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Development Blog",
  description: "Dated technical and architectural notes from AlphaLens AI's pre-launch engineering phase.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Development · Blog"
        title="Development log"
        lead="Dated architectural notes, data governance rules, and engineering rationale published as AlphaLens AI progresses. Only genuine pre-launch entries from December 2026 onward appear here."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Development" }, { label: "Development Blog" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="divide-y divide-border border-y border-border max-w-[82ch]">
          {BLOG_ENTRIES.map((post) => (
            <article key={post.slug} id={post.slug} className="py-10 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <time dateTime={post.date} className="font-mono text-[12px] text-ink-muted tabular-nums">
                  {post.date}
                </time>
                <StatusBadge>{post.category}</StatusBadge>
              </div>
              <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
                {post.title}
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-ink font-medium">
                {post.summary}
              </p>
              <div className="space-y-3 text-[14.5px] leading-[1.7] text-ink-secondary">
                {post.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
