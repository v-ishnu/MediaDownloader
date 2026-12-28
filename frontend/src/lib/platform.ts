import type { ContentType, Platform } from "@/types/media";

export interface DetectedClientPlatform {
  platform: Platform;
  contentType: ContentType;
  label: string;
  contentLabel: string;
}

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

const FACEBOOK_HOSTS = new Set([
  "facebook.com",
  "www.facebook.com",
  "m.facebook.com",
  "web.facebook.com",
  "fb.watch",
  "fb.com",
  "www.fb.com",
]);

const INSTAGRAM_HOSTS = new Set([
  "instagram.com",
  "www.instagram.com",
  "m.instagram.com",
]);

export function detectPlatformFromInput(raw: string): DetectedClientPlatform | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const host = parsed.hostname.toLowerCase().replace(/\.$/, "");
  const path = parsed.pathname.toLowerCase();

  if (YOUTUBE_HOSTS.has(host)) {
    if (path.startsWith("/shorts/")) {
      return {
        platform: "youtube",
        contentType: "shorts",
        label: "YouTube",
        contentLabel: "Shorts",
      };
    }
    if (host === "music.youtube.com") {
      return {
        platform: "youtube",
        contentType: "audio",
        label: "YouTube",
        contentLabel: "Music",
      };
    }
    return {
      platform: "youtube",
      contentType: "video",
      label: "YouTube",
      contentLabel: "Video",
    };
  }

  if (FACEBOOK_HOSTS.has(host)) {
    if (path.startsWith("/reel/") || path.startsWith("/reels/") || path.startsWith("/share/r/")) {
      return {
        platform: "facebook",
        contentType: "reel",
        label: "Facebook",
        contentLabel: "Reel",
      };
    }
    if (path.includes("/posts/") || path.includes("/photo") || path.startsWith("/share/p/")) {
      return {
        platform: "facebook",
        contentType: "post",
        label: "Facebook",
        contentLabel: "Post",
      };
    }
    return {
      platform: "facebook",
      contentType: "video",
      label: "Facebook",
      contentLabel: "Video",
    };
  }

  if (INSTAGRAM_HOSTS.has(host)) {
    if (path.startsWith("/reels/audio/")) {
      return {
        platform: "instagram",
        contentType: "audio",
        label: "Instagram",
        contentLabel: "Audio",
      };
    }
    if (path.startsWith("/reel/") || path.startsWith("/reels/")) {
      return {
        platform: "instagram",
        contentType: "reel",
        label: "Instagram",
        contentLabel: "Reel",
      };
    }
    if (path.startsWith("/p/")) {
      return {
        platform: "instagram",
        contentType: "post",
        label: "Instagram",
        contentLabel: "Post",
      };
    }
    return {
      platform: "instagram",
      contentType: "post",
      label: "Instagram",
      contentLabel: "Media",
    };
  }

  return null;
}

export function getPlatformLabel(platform: Platform): string {
  switch (platform) {
    case "youtube":
      return "YouTube";
    case "facebook":
      return "Facebook";
    case "instagram":
      return "Instagram";
  }
}

export function getContentTypeLabel(contentType: ContentType): string {
  switch (contentType) {
    case "video":
      return "Video";
    case "shorts":
      return "Shorts";
    case "reel":
      return "Reel";
    case "post":
      return "Post Media";
    case "audio":
      return "Audio";
    case "image":
      return "Image";
  }
}
