from __future__ import annotations

from pathlib import Path
from typing import Dict, Optional

from app.config import Settings
from app.core.errors import InvalidURLError, UnsupportedPlatformError
from app.core.format_selector import parse_format_catalog
from app.core.metadata import fetch_and_store_thumbnail, pick_best_thumbnail
from app.core.security import validate_public_url
from app.core.storage import TempStorage
from app.core.url_detector import detect_url
from app.extractors.base import BasePlatformExtractor, ExtractedInfo, ProgressCallback
from app.extractors.facebook import FacebookExtractor
from app.extractors.instagram import InstagramExtractor
from app.extractors.youtube import YouTubeExtractor
from app.schemas.media import ConversionType, InspectResponse, MediaFormat, Platform


class UnifiedExtractorEngine:
    """
    Single unified Python extraction engine managing all platform adapters.
    """

    def __init__(self, settings: Settings, storage: TempStorage) -> None:
        self.settings = settings
        self.storage = storage
        common_kwargs = {
            "max_file_size_bytes": settings.max_file_size_bytes,
            "max_duration_seconds": settings.max_duration_seconds,
            "ffmpeg_bin": settings.resolved_ffmpeg,
            "deno_bin": settings.resolved_deno,
        }
        self._adapters: Dict[Platform, BasePlatformExtractor] = {
            Platform.YOUTUBE: YouTubeExtractor(**common_kwargs),
            Platform.FACEBOOK: FacebookExtractor(**common_kwargs),
            Platform.INSTAGRAM: InstagramExtractor(**common_kwargs),
        }

    def get_adapter(self, platform: Platform) -> BasePlatformExtractor:
        adapter = self._adapters.get(platform)
        if not adapter:
            raise UnsupportedPlatformError(f"Unsupported platform: {platform.value}")
        return adapter

    async def validate_and_detect(self, raw_url: str) -> tuple[str, Platform, BasePlatformExtractor]:
        normalized_url, _host, _ips = await validate_public_url(raw_url, allow_thumbnail_cdn=False)
        detected = detect_url(normalized_url)
        adapter = self.get_adapter(detected.platform)
        if not adapter.can_handle(normalized_url):
            raise UnsupportedPlatformError("No extractor available for this URL.")
        return normalized_url, detected.platform, adapter

    async def inspect(self, raw_url: str) -> InspectResponse:
        normalized_url, _platform, adapter = await self.validate_and_detect(raw_url)
        extracted: ExtractedInfo = await adapter.extract_info(
            normalized_url,
            timeout=self.settings.inspect_timeout_seconds,
        )
        catalog = parse_format_catalog(extracted.raw_info)
        thumb_url, thumb_w, thumb_h = pick_best_thumbnail(extracted.raw_info)
        thumbnail_info = await fetch_and_store_thumbnail(
            thumb_url,
            self.storage,
            title=extracted.title,
            max_bytes=self.settings.max_thumbnail_size_bytes,
            width=thumb_w,
            height=thumb_h,
        )

        warnings: list[str] = []
        if not self.settings.resolved_ffmpeg:
            warnings.append("FFmpeg is not currently available; format conversion and adaptive stream merging may be unavailable.")
        if not catalog.formats:
            warnings.append("No downloadable public formats were reported by the source.")

        return InspectResponse(
            platform=extracted.platform,
            content_type=extracted.content_type,
            source_url=extracted.source_url,
            media_id=extracted.media_id,
            title=extracted.title,
            uploader=extracted.uploader,
            duration_seconds=extracted.duration_seconds,
            thumbnail=thumbnail_info,
            resolutions=catalog.resolutions,
            formats=catalog.formats,
            audio_options=catalog.audio_options,
            available_conversions=catalog.available_conversions,
            is_image_only=catalog.is_image_only,
            warnings=warnings,
        )

    def resolve_format_selector(
        self,
        formats: list[MediaFormat],
        requested_format_id: Optional[str],
        conversion: ConversionType,
    ) -> tuple[str, Optional[MediaFormat]]:
        """
        Translate a user's selected format_id + conversion into a safe yt-dlp
        format selector using strictly inspected formats.
        """
        selected: Optional[MediaFormat] = None
        if requested_format_id:
            selected = next((f for f in formats if f.format_id == requested_format_id), None)
            if selected is None:
                raise InvalidURLError(
                    "The selected format is not available for this media. Please re-inspect the URL and choose a listed format."
                )

        if conversion == ConversionType.MP3:
            if selected and selected.has_audio:
                return selected.format_id, selected
            best_audio = next((f for f in formats if f.media_kind == "audio"), None)
            if best_audio:
                return best_audio.format_id, best_audio
            best_muxed = next((f for f in formats if f.has_audio), None)
            if best_muxed:
                return best_muxed.format_id, best_muxed
            raise InvalidURLError("No audio stream is available for MP3 conversion.")

        if selected:
            if selected.requires_merge:
                # Pair with best available audio track for valid MP4 output
                if self.settings.resolved_ffmpeg:
                    return f"{selected.format_id}+bestaudio/best", selected
                return selected.format_id, selected
            return selected.format_id, selected

        # Default fallback when no explicit format_id is provided
        if conversion == ConversionType.MP4:
            best_video = next((f for f in formats if f.media_kind == "video"), None)
            if best_video and best_video.requires_merge and self.settings.resolved_ffmpeg:
                return f"{best_video.format_id}+bestaudio/best", best_video
            if best_video:
                return best_video.format_id, best_video
            return "bestvideo+bestaudio/best", None

        return "best", None

    async def download_source(
        self,
        adapter: BasePlatformExtractor,
        normalized_url: str,
        format_selector: str,
        job_dir: Path,
        *,
        progress_cb: Optional[ProgressCallback] = None,
    ) -> Path:
        return await adapter.download(
            normalized_url,
            format_selector,
            job_dir,
            "source.%(ext)s",
            timeout=self.settings.download_timeout_seconds,
            progress_cb=progress_cb,
        )
