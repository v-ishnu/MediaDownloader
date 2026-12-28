import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PLATFORM_DISPLAY_NAMES, TOOL_PAGES_BY_SLUG } from "@/lib/tool-pages";

interface RelatedToolsProps {
  slugs: string[];
}

export function RelatedTools({ slugs }: RelatedToolsProps) {
  const tools = slugs.map((s) => TOOL_PAGES_BY_SLUG[s]).filter(Boolean);
  if (tools.length === 0) return null;

  return (
    <section aria-label="Related tools" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
        Related Downloaders
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/${tool.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
                {PLATFORM_DISPLAY_NAMES[tool.platform]}
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-900 group-hover:text-zinc-950">
                {tool.navLabel}
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-zinc-600 group-hover:text-zinc-900">
              Open tool
              <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
