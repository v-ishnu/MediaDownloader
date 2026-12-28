"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, ChevronDown, Menu, X } from "lucide-react";

import { TOOL_GROUPS } from "@/lib/tool-pages";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-zinc-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white shadow-sm">
            <ArrowDownToLine className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">MediaFlow</span>
        </Link>

        {/* Desktop platform dropdowns */}
        <nav aria-label="Primary" className="hidden items-center gap-5 text-sm text-zinc-600 md:flex">
          {TOOL_GROUPS.map((group) => (
            <div key={group.platform} className="group relative py-4">
              <button
                type="button"
                className="inline-flex items-center gap-1 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
              >
                {group.label}
                <ChevronDown className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full w-56 -translate-y-1 rounded-xl border border-zinc-200 bg-white p-1.5 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {group.tools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/${tool.slug}`}
                    className="block rounded-lg px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                  >
                    {tool.navLabel}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-600 sm:inline-flex">
            No account needed
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center rounded-lg border border-zinc-200 p-2 text-zinc-700 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <div className="max-h-[75vh] overflow-y-auto border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <div className="grid gap-5 sm:grid-cols-2">
            {TOOL_GROUPS.map((group) => (
              <div key={group.platform}>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  {group.label}
                </p>
                <div className="mt-2 flex flex-col gap-1">
                  {group.tools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/${tool.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-2 py-1.5 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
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
