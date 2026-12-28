import Link from "next/link";

import { TOOL_GROUPS } from "@/lib/tool-pages";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TOOL_GROUPS.map((group) => (
            <div key={group.platform}>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-900">
                {group.label}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.tools.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/${tool.slug}`}
                      className="text-xs text-zinc-600 transition-colors hover:text-zinc-900"
                    >
                      {tool.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-zinc-200 pt-6 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/about" className="transition-colors hover:text-zinc-900">
              About Us
            </Link>
            <Link href="/contact" className="transition-colors hover:text-zinc-900">
              Contact
            </Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-zinc-900">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-zinc-900">
              Terms of Service
            </Link>
            <Link href="/copyright" className="transition-colors hover:text-zinc-900">
              Copyright / DMCA
            </Link>
            <Link href="/disclaimer" className="transition-colors hover:text-zinc-900">
              Disclaimer
            </Link>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="font-semibold text-zinc-800">MediaFlow</span> — Public media utility for YouTube, Facebook, Instagram, and TikTok.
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
