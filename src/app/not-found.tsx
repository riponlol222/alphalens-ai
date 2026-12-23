import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-ink-muted">
          404 · Not Found
        </p>
        <h1 className="mt-4 font-serif text-[36px] font-normal text-ink">
          Page not found
        </h1>
        <p className="mt-3 text-[15px] text-ink-secondary max-w-[46ch]">
          The requested path does not exist in the AlphaLens AI pre-launch documentation index.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="px-4 py-2 text-sm font-medium bg-navy text-paper rounded-[2px] hover:bg-navy-hover transition-colors"
          >
            Return home
          </Link>
          <Link
            href="/labs"
            className="px-4 py-2 text-sm font-medium border border-border text-ink rounded-[2px] hover:border-navy transition-colors"
          >
            Visit AI Labs
          </Link>
        </div>
      </div>
    </section>
  );
}
