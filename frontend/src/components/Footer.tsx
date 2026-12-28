export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <span className="font-semibold text-zinc-800">MediaFlow</span> — Public media utility for YouTube, Facebook, Instagram, and TikTok.
        </p>
        <p className="max-w-md sm:text-right">
          Only download content you have permission to save. Does not bypass DRM, private content, or platform access controls.
        </p>
      </div>
    </footer>
  );
}
