"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { HEADER_NAV_GROUPS, SITE_META } from "@/data/site";
import { BrandMark } from "./BrandMark";

export function SiteHeader() {
  const pathname = usePathname();
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenGroup(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-border"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-ink hover:text-navy transition-colors whitespace-nowrap"
          >
            <BrandMark className="h-[18px] w-[18px] text-navy shrink-0" />
            <span className="font-sans text-[17px] font-semibold tracking-[-0.02em]">
              {SITE_META.brand}
            </span>
          </Link>
          <span className="hidden xl:inline-block h-3.5 w-px bg-border" aria-hidden="true" />
          <span className="hidden xl:inline-block font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted whitespace-nowrap">
            Early Access · India
          </span>
        </div>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {HEADER_NAV_GROUPS.map((group) => {
            const isOpen = openGroup === group.id;
            const hasActive = group.items.some((item) => pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`)));

            return (
              <div key={group.id} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`nav-menu-${group.id}`}
                  onClick={() => setOpenGroup(isOpen ? null : group.id)}
                  className={`inline-flex items-center gap-1 px-3 py-2 text-[13.5px] font-medium transition-colors rounded-[2px] whitespace-nowrap ${
                    hasActive || isOpen
                      ? "text-navy bg-navy-soft"
                      : "text-ink-secondary hover:text-ink hover:bg-alabaster"
                  }`}
                >
                  {group.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`nav-menu-${group.id}`}
                    className="absolute right-0 top-full mt-1.5 w-[290px] bg-paper border border-border rounded-[2px] py-2 shadow-[0_8px_24px_rgba(17,22,29,0.06)]"
                  >
                    {group.items.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`block px-4 py-2.5 transition-colors ${
                            active ? "bg-navy-soft" : "hover:bg-alabaster"
                          }`}
                        >
                          <div className={`text-[13.5px] font-medium ${active ? "text-navy" : "text-ink"}`}>
                            {item.label}
                          </div>
                          {item.description && (
                            <div className="mt-0.5 text-[12px] leading-[1.45] text-ink-muted">
                              {item.description}
                            </div>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          <Link
            href="/research"
            className={`inline-flex items-center px-3 py-2 text-[13.5px] font-medium transition-colors rounded-[2px] whitespace-nowrap ${
              pathname === "/research"
                ? "text-navy bg-navy-soft"
                : "text-forest hover:text-navy hover:bg-forest-soft"
            }`}
          >
            Research Lab
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/early-access"
            className="inline-flex items-center px-3.5 py-2 text-[13px] font-medium bg-navy text-paper hover:bg-navy-hover transition-colors rounded-[2px] whitespace-nowrap"
          >
            Early Access
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center h-9 w-9 border border-border rounded-[2px] text-ink hover:bg-alabaster"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-paper max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="mx-auto max-w-[1200px] px-5 py-6 space-y-6">
            {HEADER_NAV_GROUPS.map((group) => (
              <div key={group.id} className="border-b border-border-subtle pb-5 last:border-b-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-3">
                  {group.label}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`block py-1.5 text-[14px] ${
                          pathname === item.href ? "text-navy font-medium" : "text-ink-secondary hover:text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/early-access"
                className="inline-flex items-center px-4 py-2 text-sm font-medium bg-navy text-paper rounded-[2px]"
              >
                Early Access
              </Link>
              <Link
                href="/compliance"
                className="inline-flex items-center px-4 py-2 text-sm font-medium border border-border text-ink rounded-[2px]"
              >
                Compliance & Risk
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
