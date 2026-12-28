from __future__ import annotations

import pytest

from app.core.errors import InvalidURLError, SecurityBlockError, UnsupportedPlatformError
from app.core.url_detector import detect_url
from app.schemas.media import ContentType, Platform
from app.utils.validators import validate_url_syntax


@pytest.mark.parametrize(
    ("url", "expected_platform", "expected_type"),
    [
        ("https://www.youtube.com/watch?v=dQw4w9WgXcQ", Platform.YOUTUBE, ContentType.VIDEO),
        ("https://youtu.be/dQw4w9WgXcQ", Platform.YOUTUBE, ContentType.VIDEO),
        ("https://www.youtube.com/shorts/abc123XYZ", Platform.YOUTUBE, ContentType.SHORTS),
        ("https://music.youtube.com/watch?v=abc123XYZ", Platform.YOUTUBE, ContentType.AUDIO),
        ("https://www.facebook.com/watch/?v=123456789", Platform.FACEBOOK, ContentType.VIDEO),
        ("https://www.facebook.com/reel/987654321", Platform.FACEBOOK, ContentType.REEL),
        ("https://fb.watch/abc123/", Platform.FACEBOOK, ContentType.VIDEO),
        ("https://www.facebook.com/somepage/posts/111222333", Platform.FACEBOOK, ContentType.POST),
        ("https://www.instagram.com/reel/C12345abc/", Platform.INSTAGRAM, ContentType.REEL),
        ("https://www.instagram.com/p/C98765xyz/", Platform.INSTAGRAM, ContentType.POST),
        ("https://www.instagram.com/reels/audio/1234567890/", Platform.INSTAGRAM, ContentType.AUDIO),
        ("https://www.instagram.com/tv/C55555aaa/", Platform.INSTAGRAM, ContentType.VIDEO),
    ],
)
def test_detect_supported_urls(url: str, expected_platform: Platform, expected_type: ContentType) -> None:
    normalized, _host = validate_url_syntax(url)
    detected = detect_url(normalized)
    assert detected.platform == expected_platform
    assert detected.content_type == expected_type


def test_unsupported_domain_rejected() -> None:
    with pytest.raises(InvalidURLError):
        validate_url_syntax("https://example.com/video/123")


def test_non_http_scheme_blocked() -> None:
    with pytest.raises(SecurityBlockError):
        validate_url_syntax("file:///etc/passwd")


def test_embedded_credentials_blocked() -> None:
    with pytest.raises(SecurityBlockError):
        validate_url_syntax("https://user:pass@www.youtube.com/watch?v=abc")


def test_ip_literal_blocked() -> None:
    with pytest.raises(SecurityBlockError):
        validate_url_syntax("http://127.0.0.1/watch?v=abc")


def test_custom_port_blocked() -> None:
    with pytest.raises(SecurityBlockError):
        validate_url_syntax("https://www.youtube.com:8443/watch?v=abc")


def test_detect_platform_rejects_unknown_host() -> None:
    with pytest.raises(UnsupportedPlatformError):
        detect_url("https://vimeo.com/123456")
