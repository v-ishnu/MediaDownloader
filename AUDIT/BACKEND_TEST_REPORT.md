# BACKEND_TEST_REPORT.md

- **Test suite**: `backend/.venv/bin/pytest -q`
- **Final result**: **`164 passed, 1 warning in 0.55s`** (Starlette `TestClient` deprecation notice only).
- **Covered modules**:
  - `test_api.py`: health, security headers, 422 validation, 502 extraction error masking, 500 masking, mocked inspect, token streaming.
  - `test_url_detector.py`: YouTube, Facebook, Instagram, TikTok patterns, domain/scheme/credential/IP/port rejections.
  - `test_security.py`: SSRF, DNS rebinding, private IP blocking, safe redirect hop checks, rate limiter.
  - `test_format_selector.py`: real format parsing, image-only catalog detection.
  - `test_youtube_extractor.py`: YouTube regression tests (untouched).
  - `test_facebook_extractor.py` & `test_facebook_fixes.py`: video/reel/post/share redirects, `curl_cffi` diagnostics, `lookaside.fbsbx.com` rejection, `login_required`, `restricted_content`, `rate_limited`.
  - `test_instagram_extractor.py`, `test_instagram_fixes.py`, `test_instagram_profile_detection.py`: Reel/video/image/carousel/mixed carousel, `ignore_no_formats_error`, profile picture HTML/JSON/OG/JSON-LD extraction, logo filtering, private/login/missing/429/504/502 error classification.
  - `test_tiktok_extractor.py`: video/short URL/photo-mode/carousel/profile tests.
  - `test_image_and_profile_extraction.py`: magic-byte sniffing, pure-Python dimensions parser, URL deduplication, meta tag parsing, single image download, disk-backed ZIP build.
  - `test_storage_and_csp.py` (**added**): proves `TempStorage.cleanup_expired()` never deletes files with `active_streams > 0` and verifies `Content-Security-Policy` API header.
