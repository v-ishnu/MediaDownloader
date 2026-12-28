import { Cpu, Gauge, Lock, ShieldCheck, SlidersHorizontal, Trash2 } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "No account required",
    description: "Completely public tool with zero sign-ups, passwords, cookies, or tracking profiles.",
  },
  {
    icon: SlidersHorizontal,
    title: "Real source formats",
    description: "Displays only resolutions, containers, and audio tracks genuinely provided by the source.",
  },
  {
    icon: Cpu,
    title: "FFmpeg conversion",
    description: "Fast stream remuxing, MP4 finalization, adaptive stream merging, and MP3 audio extraction.",
  },
  {
    icon: Lock,
    title: "SSRF & abuse protection",
    description: "Domain allowlisting, DNS/private-IP blocking, IP rate limiting, and signed temp tokens.",
  },
  {
    icon: Gauge,
    title: "Streaming downloads",
    description: "Background job processing and chunked file streaming keep memory usage low and reliable.",
  },
  {
    icon: Trash2,
    title: "Automatic cleanup",
    description: "Temporary media and thumbnails expire automatically and are removed on a background schedule.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-xl">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
          Built for reliability &amp; privacy
        </h2>
        <p className="mt-2 text-sm text-zinc-600 sm:text-base">
          Designed around clean single-backend architecture and strict resource controls.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feat) => {
          const Icon = feat.icon;
          return (
            <div key={feat.title} className="rounded-2xl border border-zinc-200 bg-white p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
                <Icon className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-zinc-900">{feat.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{feat.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
