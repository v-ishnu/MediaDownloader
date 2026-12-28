const STEPS = [
  {
    step: "01",
    title: "Paste a public URL",
    description:
      "Copy any supported YouTube, Facebook, Instagram, or TikTok link. Platform and content type are detected automatically.",
  },
  {
    step: "02",
    title: "Choose a real format",
    description:
      "Inspect actual resolutions, codecs, thumbnails, and audio tracks reported by the source — never fake options.",
  },
  {
    step: "03",
    title: "Stream & auto-clean",
    description:
      "FFmpeg prepares MP4 or MP3 output on the server and streams it directly to your browser before deleting temp files.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-[var(--border)] bg-[var(--surface-2)]/60">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
            How it works
          </h2>
          <p className="mt-2 text-sm text-[var(--fg-muted)] sm:text-base">
            Three straightforward steps from link to saved file.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {STEPS.map((item) => (
            <div key={item.step} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">{item.step}</span>
              <h3 className="mt-3 text-base font-semibold text-[var(--fg)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
