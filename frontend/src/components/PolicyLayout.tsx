import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Footer } from "./Footer";
import { Header } from "./Header";

interface PolicyLayoutProps {
  title: string;
  breadcrumb: string;
  description: string;
  children: React.ReactNode;
}

export function PolicyLayout({ title, breadcrumb, description, children }: PolicyLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1 bg-zinc-50/40 pb-16">
        <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-zinc-500">
            <Link href="/" className="transition-colors hover:text-zinc-900">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-400" />
            <span className="font-medium text-zinc-800">{breadcrumb}</span>
          </nav>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {description}
          </p>

          <article className="mt-8 space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 text-sm leading-relaxed text-zinc-700 sm:p-8">
            {children}
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
