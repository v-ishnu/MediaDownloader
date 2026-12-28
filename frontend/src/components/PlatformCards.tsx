import { Check } from "lucide-react";
import { PlatformBadge } from "./PlatformBadge";
import type { Platform } from "@/types/media";

const PLATFORMS: Array<{
  platform: Platform;
  description: string;
  capabilities: string[];
}> = [
  {
    platform: "youtube",
    description: "Inspect and download publicly available videos, Shorts, thumbnails, and audio tracks.",
    capabilities: [
      "YouTube Video Downloader",
      "YouTube Shorts Downloader",
      "YouTube Thumbnail Downloader",
      "YouTube to MP4 & MP3",
    ],
  },
  {
    platform: "facebook",
    description: "Save public Facebook videos, Reels, and supported share links in real source formats.",
    capabilities: [
      "Facebook Video & Watch Links",
      "Facebook Reels Downloader",
      "Share & fb.watch Resolution",
      "Facebook to MP4 & MP3",
    ],
  },
  {
    platform: "instagram",
    description: "Extract publicly accessible Instagram Reels, video posts, and carousels when allowed.",
    capabilities: [
      "Instagram Reels Downloader",
      "Accessible Post & Carousel Media",
      "Audio Extraction from Reels",
      "Instagram to MP4 & MP3",
    ],
  },
  {
    platform: "tiktok",
    description: "Inspect and download publicly accessible TikTok videos, short links, and audio tracks.",
    capabilities: [
      "TikTok Video Downloader",
      "vm.tiktok & vt.tiktok Links",
      "Thumbnail Preview & Save",
      "TikTok to MP4 & MP3",
    ],
  },
];

export function PlatformCards() {
  return (
    <section id="platforms" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-xl">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
          Supported platforms
        </h2>
        <p className="mt-2 text-sm text-[var(--fg-muted)] sm:text-base">
          Powered by a single unified Python extraction engine with shared FFmpeg conversion.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLATFORMS.map((item) => (
          <div
            key={item.platform}
            className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div>
              <PlatformBadge platform={item.platform} size="md" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">{item.description}</p>
            <ul className="mt-5 space-y-2.5 text-sm text-[var(--fg)]">
              {item.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
