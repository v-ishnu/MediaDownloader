"use client";

import { useMemo, useRef, useState } from "react";
import { AlertCircle, ArrowRight, ClipboardPaste, Link2, Loader2, X } from "lucide-react";

import { ApiError, inspectMedia } from "@/lib/api";
import { detectPlatformFromInput } from "@/lib/platform";
import type { InspectResponse } from "@/types/media";
import { MediaResults } from "./MediaResults";
import { PlatformBadge } from "./PlatformBadge";

export function HeroDownloader() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<InspectResponse | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const detected = useMemo(() => detectPlatformFromInput(url), [url]);

  const handleInspect = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) {
      setError("Paste a public YouTube, Facebook, Instagram, or TikTok URL first.");
      inputRef.current?.focus();
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setError(null);
    setLoading(true);
    setResult(null);

    try {
      const inspected = await inspectMedia(trimmed, controller.signal);
      setResult(inspected);
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Unable to reach the extraction server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text.trim());
        setError(null);
        inputRef.current?.focus();
      }
    } catch {
      inputRef.current?.focus();
    }
  };

  const handleClear = () => {
    abortRef.current?.abort();
    setUrl("");
    setError(null);
    setResult(null);
    inputRef.current?.focus();
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-5xl px-4 pt-16 pb-16 sm:px-6 sm:pt-22 sm:pb-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--fg-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            YouTube · Facebook · Instagram · TikTok
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[var(--fg)] sm:text-5xl">
            Download public videos &amp; audio in seconds
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
            Paste any public link to inspect real available resolutions, extract MP3 audio, or save thumbnails — no login, no extensions, no clutter.
          </p>
        </div>

        {/* Universal URL input */}
        <form onSubmit={handleInspect} className="mx-auto mt-9 max-w-3xl" noValidate>
          <div className="flex flex-col gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xs transition-shadow focus-within:border-[var(--accent)] focus-within:shadow-sm sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-2.5 pl-2.5 pr-1">
              <Link2 className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
              <input
                ref={inputRef}
                type="url"
                inputMode="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Paste a YouTube, Facebook, Instagram, or TikTok URL..."
                aria-label="Media URL"
                className="w-full bg-transparent py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none sm:text-[15px]"
              />
              {url ? (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear URL"
                  className="rounded-lg p-1.5 text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--fg)]"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePaste}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <ClipboardPaste className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Paste</span>
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-65 sm:shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Inspecting...</span>
                </>
              ) : (
                <>
                  <span>Download</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          {/* Live platform detection indicator */}
          <div className="mt-3 flex min-h-6 items-center justify-center">
            {detected ? (
              <div className="inline-flex items-center gap-2 text-xs text-zinc-500">
                <span>Detected:</span>
                <PlatformBadge platform={detected.platform} suffix={detected.contentLabel} />
              </div>
            ) : url.trim().length > 8 ? (
              <p className="text-xs text-amber-700">
                Supported domains: youtube.com, youtu.be, facebook.com, fb.watch, instagram.com, tiktok.com, vm.tiktok.com, vt.tiktok.com
              </p>
            ) : (
              <p className="text-xs text-zinc-400">
                Only publicly accessible content is processed. Private or DRM-protected links are not bypassed.
              </p>
            )}
          </div>

          {error ? (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          ) : null}
        </form>

        {result ? <MediaResults media={result} onReset={handleClear} /> : null}
      </div>
    </section>
  );
}
