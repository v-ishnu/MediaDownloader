from __future__ import annotations

from typing import Any, Dict, Optional
from urllib.parse import urlparse

from app.extractors.base import BasePlatformExtractor
from app.schemas.media import ContentType, Platform
from app.utils.validators import PLATFORM_ALLOWED_HOSTS


class FacebookExtractor(BasePlatformExtractor):
    """Platform adapter for public Facebook videos, Reels, and post media."""

    platform = Platform.FACEBOOK

    def can_handle(self, url: str) -> bool:
        host = (urlparse(url).hostname or "").lower().rstrip(".")
        return host in PLATFORM_ALLOWED_HOSTS["facebook"]

    def _allowed_extractors(self) -> list[str]:
        return [r"(?i)^facebook(:.*)?$"]

    def detect_content_type(self, url: str, info: Optional[Dict[str, Any]] = None) -> ContentType:
        path = (urlparse(url).path or "").lower()
        if "/reel/" in path or "/reels/" in path or "/share/r/" in path:
            return ContentType.REEL
        if info and "reel" in str(info.get("webpage_url") or "").lower():
            return ContentType.REEL
        return super().detect_content_type(url, info)

    def _base_ydl_opts(self, *, socket_timeout: int = 20) -> Dict[str, Any]:
        opts = super()._base_ydl_opts(socket_timeout=socket_timeout)
        opts["http_headers"] = {
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
            ),
            "Accept-Language": "en-US,en;q=0.9",
        }
        return opts
