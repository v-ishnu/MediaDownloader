import Link from "next/link";

import { TOOL_GROUPS } from "@/lib/tool-pages";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TOOL_GROUPS.map((group) => (
            <div key={group.platform}>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--fg)]">
                {group.label}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.tools.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/${tool.slug}`}
                      className="text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                    >
                      {tool.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-muted)]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/about" className="transition-colors hover:text-[var(--fg)]">
              About Us
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[var(--fg)]">
              Contact
            </Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-[var(--fg)]">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-[var(--fg)]">
              Terms of Service
            </Link>
            <Link href="/copyright" className="transition-colors hover:text-[var(--fg)]">
              Copyright / DMCA
            </Link>
            <Link href="/disclaimer" className="transition-colors hover:text-[var(--fg)]">
              Disclaimer
            </Link>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="font-semibold text-[var(--fg)]">fastmediadownload</span> — Public media utility for YouTube, Facebook, Instagram, and TikTok.
            </p>
            <p className="max-w-md sm:text-right">
              Only download content you have permission to save. Does not bypass DRM, private content, or platform access controls.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
