"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, ChevronDown, Menu, X } from "lucide-react";

import { TOOL_GROUPS } from "@/lib/tool-pages";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-[var(--fg)]">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-white shadow-xs">
            <ArrowDownToLine className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">fastmediadownload</span>
        </Link>

        {/* Desktop platform dropdowns */}
        <nav aria-label="Primary" className="hidden items-center gap-5 text-sm md:flex">
          {TOOL_GROUPS.map((group) => (
            <div key={group.platform} className="group relative py-4">
              <button
                type="button"
                className="inline-flex items-center gap-1 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                {group.label}
                <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full w-56 -translate-y-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {group.tools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/${tool.slug}`}
                    className="block rounded-lg px-3 py-2 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--fg)]"
                  >
                    {tool.navLabel}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden md:flex">
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--fg)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <div className="max-h-[75vh] overflow-y-auto border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 md:hidden">
          <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
            <span className="text-xs font-medium text-[var(--fg-muted)]">Appearance</span>
            <ThemeToggle />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {TOOL_GROUPS.map((group) => (
              <div key={group.platform}>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--fg-muted)]">
                  {group.label}
                </p>
                <div className="mt-2 flex flex-col gap-1">
                  {group.tools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/${tool.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-2 py-1.5 text-sm text-[var(--fg)] hover:bg-[var(--surface-2)]"
                    >
                      {tool.navLabel}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
