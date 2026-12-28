from __future__ import annotations

import re
from dataclasses import dataclass
from urllib.parse import parse_qs, urlparse

from app.core.errors import UnsupportedPlatformError
from app.schemas.media import ContentType, Platform
from app.utils.validators import PLATFORM_ALLOWED_HOSTS


@dataclass(frozen=True)
class DetectedURL:
    platform: Platform
    content_type: ContentType
    normalized_url: str
    hostname: str


_YT_SHORTS_RE = re.compile(r"^/shorts/([A-Za-z0-9_-]+)", re.IGNORECASE)
_YT_WATCH_RE = re.compile(r"^/(watch|live|embed|v)(/|$)", re.IGNORECASE)

_FB_REELS_RE = re.compile(r"^/reel(s)?/([A-Za-z0-9_-]+)", re.IGNORECASE)
_FB_VIDEO_RE = re.compile(r"^/(watch|video\.php|[^/]+/videos/\d+|share/v/|share/r/)", re.IGNORECASE)
_FB_POST_RE = re.compile(r"^/([^/]+/posts/|permalink\.php|story\.php|photo(\.php|/)|share/p/)", re.IGNORECASE)

_IG_REEL_RE = re.compile(r"^/(reel|reels)/([A-Za-z0-9_-]+)", re.IGNORECASE)
_IG_POST_RE = re.compile(r"^/p/([A-Za-z0-9_-]+)", re.IGNORECASE)
_IG_AUDIO_RE = re.compile(r"^/reels/audio/([0-9]+)", re.IGNORECASE)
_IG_TV_RE = re.compile(r"^/tv/([A-Za-z0-9_-]+)", re.IGNORECASE)


def detect_platform(url: str) -> Platform:
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower().rstrip(".")
    for platform_key, allowed_hosts in PLATFORM_ALLOWED_HOSTS.items():
        if host in allowed_hosts:
            return Platform(platform_key)
    raise UnsupportedPlatformError(
        "Unsupported platform. Please submit a public YouTube, Facebook, or Instagram URL."
    )


def detect_content_type(platform: Platform, url: str) -> ContentType:
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower().rstrip(".")
    path = parsed.path or "/"
    query = parse_qs(parsed.query)

    if platform == Platform.YOUTUBE:
        if _YT_SHORTS_RE.match(path):
            return ContentType.SHORTS
        if host == "music.youtube.com":
            return ContentType.AUDIO
        if host == "youtu.be" or _YT_WATCH_RE.match(path) or "v" in query:
            return ContentType.VIDEO
        return ContentType.VIDEO

    if platform == Platform.FACEBOOK:
        if _FB_REELS_RE.match(path) or path.startswith("/share/r/"):
            return ContentType.REEL
        if host == "fb.watch" or _FB_VIDEO_RE.match(path) or "v" in query:
            return ContentType.VIDEO
        if _FB_POST_RE.match(path):
            return ContentType.POST
        return ContentType.VIDEO

    if platform == Platform.INSTAGRAM:
        if _IG_AUDIO_RE.match(path):
            return ContentType.AUDIO
        if _IG_REEL_RE.match(path):
            return ContentType.REEL
        if _IG_POST_RE.match(path):
            return ContentType.POST
        if _IG_TV_RE.match(path):
            return ContentType.VIDEO
        return ContentType.POST

    return ContentType.VIDEO


def detect_url(normalized_url: str) -> DetectedURL:
    parsed = urlparse(normalized_url)
    host = (parsed.hostname or "").lower().rstrip(".")
    platform = detect_platform(normalized_url)
    content_type = detect_content_type(platform, normalized_url)
    return DetectedURL(
        platform=platform,
        content_type=content_type,
        normalized_url=normalized_url,
        hostname=host,
    )
