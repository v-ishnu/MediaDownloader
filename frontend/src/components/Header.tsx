import { ArrowDownToLine } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-zinc-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white shadow-sm">
            <ArrowDownToLine className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">MediaFlow</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-zinc-600 sm:flex">
          <a href="#platforms" className="transition-colors hover:text-zinc-900">
            Platforms
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-zinc-900">
            How it works
          </a>
          <a href="#features" className="transition-colors hover:text-zinc-900">
            Features
          </a>
          <a href="#faq" className="transition-colors hover:text-zinc-900">
            FAQ
          </a>
        </nav>

        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-600">
          No account needed
        </span>
      </div>
    </header>
  );
}
