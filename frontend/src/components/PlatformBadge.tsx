import type { Platform } from "@/types/media";
import { getPlatformLabel } from "@/lib/platform";

interface PlatformBadgeProps {
  platform: Platform;
  suffix?: string;
  size?: "sm" | "md";
}

const STYLES: Record<Platform, { bg: string; text: string; dot: string; border: string }> = {
  youtube: {
    bg: "bg-red-50",
    text: "text-red-700",
    dot: "bg-red-600",
    border: "border-red-200/80",
  },
  facebook: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    dot: "bg-blue-600",
    border: "border-blue-200/80",
  },
  instagram: {
    bg: "bg-fuchsia-50",
    text: "text-fuchsia-700",
    dot: "bg-fuchsia-600",
    border: "border-fuchsia-200/80",
  },
  tiktok: {
    bg: "bg-zinc-100",
    text: "text-zinc-900",
    dot: "bg-cyan-500",
    border: "border-zinc-300/80",
  },
};

export function PlatformBadge({ platform, suffix, size = "sm" }: PlatformBadgeProps) {
  const style = STYLES[platform];
  const padding = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${style.bg} ${style.text} ${style.border} ${padding}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      <span>{getPlatformLabel(platform)}</span>
      {suffix ? <span className="opacity-70">· {suffix}</span> : null}
    </span>
  );
}
