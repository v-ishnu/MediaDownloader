from __future__ import annotations

import pytest
from starlette.requests import Request

from app.core.errors import RateLimitExceededError, SecurityBlockError
from app.core.security import (
    SlidingWindowRateLimiter,
    get_client_ip,
    is_public_ip,
    resolve_and_validate_host,
)
from app.utils.helpers import sanitize_filename
from app.utils.validators import is_allowed_thumbnail_host


@pytest.mark.parametrize(
    ("ip", "expected"),
    [
        ("8.8.8.8", True),
        ("1.1.1.1", True),
        ("127.0.0.1", False),
        ("10.0.0.1", False),
        ("172.16.0.5", False),
        ("192.168.1.10", False),
        ("169.254.169.254", False),
        ("0.0.0.0", False),
        ("::1", False),
        ("::ffff:127.0.0.1", False),
        ("fc00::1", False),
        ("fe80::1", False),
    ],
)
def test_is_public_ip(ip: str, expected: bool) -> None:
    assert is_public_ip(ip) is expected


def test_dns_rebinding_blocks_private_resolution(monkeypatch: pytest.MonkeyPatch) -> None:
    def fake_getaddrinfo(_host, _port, type=0):
        return [(2, 1, 6, "", ("169.254.169.254", 443))]

    monkeypatch.setattr("socket.getaddrinfo", fake_getaddrinfo)
    with pytest.raises(SecurityBlockError):
        resolve_and_validate_host("www.youtube.com", 443)


def test_dns_mixed_public_and_private_blocked(monkeypatch: pytest.MonkeyPatch) -> None:
    def fake_getaddrinfo(_host, _port, type=0):
        return [
            (2, 1, 6, "", ("142.250.190.78", 443)),
            (2, 1, 6, "", ("10.0.0.5", 443)),
        ]

    monkeypatch.setattr("socket.getaddrinfo", fake_getaddrinfo)
    with pytest.raises(SecurityBlockError):
        resolve_and_validate_host("www.youtube.com", 443)


def test_thumbnail_allowlist() -> None:
    assert is_allowed_thumbnail_host("i.ytimg.com")
    assert is_allowed_thumbnail_host("scontent-iad3-1.cdninstagram.com")
    assert is_allowed_thumbnail_host("scontent.xx.fbcdn.net")
    assert not is_allowed_thumbnail_host("evil.example.com")
    assert not is_allowed_thumbnail_host("127.0.0.1")


def test_client_ip_only_trusts_configured_proxies() -> None:
    def make_req(peer: str, xff: str) -> Request:
        scope = {
            "type": "http",
            "method": "GET",
            "path": "/api/health",
            "headers": [(b"x-forwarded-for", xff.encode("latin-1"))],
            "client": (peer, 12345),
        }
        return Request(scope)

    # Untrusted peer cannot spoof X-Forwarded-For
    req_untrusted = make_req("203.0.113.5", "198.51.100.99")
    assert get_client_ip(req_untrusted, ["127.0.0.1"]) == "203.0.113.5"

    # Trusted reverse proxy forwards originating client IP
    req_trusted = make_req("127.0.0.1", "198.51.100.99, 127.0.0.1")
    assert get_client_ip(req_trusted, ["127.0.0.1"]) == "198.51.100.99"


@pytest.mark.asyncio
async def test_sliding_window_rate_limiter() -> None:
    limiter = SlidingWindowRateLimiter(window_seconds=60)
    await limiter.check("198.51.100.1", "inspect", 2)
    await limiter.check("198.51.100.1", "inspect", 2)
    with pytest.raises(RateLimitExceededError):
        await limiter.check("198.51.100.1", "inspect", 2)
    # Different IP has its own bucket
    await limiter.check("198.51.100.2", "inspect", 2)


def test_sanitize_filename_removes_traversal_and_unsafe_chars() -> None:
    assert sanitize_filename("../../etc/passwd:evil*name?", ext="mp4").endswith(".mp4")
    cleaned = sanitize_filename("../../etc/passwd:evil*name?", ext="mp4")
    assert "/" not in cleaned
    assert "\\" not in cleaned
    assert ".." not in cleaned
    assert ":" not in cleaned
