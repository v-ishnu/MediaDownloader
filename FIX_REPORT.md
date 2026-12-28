# FIX_REPORT.md

Follow-up to [DIAGNOSTIC_BEFORE_FIX.md](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/DIAGNOSTIC_BEFORE_FIX.md).

## Summary of Fixes Applied
1. **Installed `curl_cffi-0.17.1` in `backend/.venv`** and updated [requirements.txt](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/backend/requirements.txt) & [pyproject.toml](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/backend/pyproject.toml) to `yt-dlp[default,curl-cffi]>=2025.11.12`.
   - Eliminated `WARNING: [facebook] The extractor is attempting impersonation, but none of these impersonate targets are available: chrome-99.`
   - Verified `yt-dlp --list-impersonate-targets` now reports `Chrome-99`, `Chrome-136`, `Firefox-155`, `Safari-27.0`, `Edge-101`, `Tor-14.5` via `curl_cffi`.
2. **Filtered out Facebook `lookaside.fbsbx.com/lookaside/crawler/` HTML interstitials** in [facebook.py](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/backend/app/extractors/facebook.py).
   - Previously returned a false-positive `INSPECT: OK` (`is_image_only=True`, `image_count=1`, `preview_url=None`) that crashed at download time with `Rejected non-image response content-type: text/html.`
   - Now returns an honest `502 extraction_failed` when no real `fbcdn.net` image or video stream is publicly exposed.
3. **Distinguished Facebook profile login walls vs. missing unauthenticated metadata** in [facebook.py](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/backend/app/extractors/facebook.py):
   - Explicit login markers → `403 login_required`.
   - Empty unauthenticated HTML with no login markers → `502 profile_picture_unavailable`.
4. **Updated deterministic tests** in [test_facebook_fixes.py](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/backend/tests/test_facebook_fixes.py) (added tests for `lookaside.fbsbx.com` rejection and Facebook profile empty HTML → `502`).

## Live Acceptance Test Results

| Feature / Target | Status | Details |
| --- | --- | --- |
| **Instagram Profile** (`https://www.instagram.com/northlane.one/`) | **Fixed and live verified** | `INSPECT: OK`, `DOWNLOAD: OK`, `northlane.one_profile.jpg`, `image/jpeg`, signature=`jpg`, `5,457` B, `150×150` |
| **Impersonation (`curl_cffi`)** | **Fixed and live verified** | `curl_cffi-0.17.1` installed; `chrome-99` warning eliminated (`Request Handlers: urllib, requests, websockets, curl_cffi`) |
| **Facebook Profile** (`https://www.facebook.com/vshnuprkash/`) | **Blocked by upstream** | Returns `403 login_required` — unauthenticated HTML contains zero exposed profile image URLs and login wall markers |
| **Facebook Share Post** (`https://www.facebook.com/share/p/1DBcZYkb6h/`) | **Blocked by upstream (false positive fixed)** | `yt-dlp` still gets `HTTP 404` on legacy Tahoe video endpoint for `pfbid...`; `og:image` points to HTML-only `lookaside.fbsbx.com` interstitial (now rejected honestly with `502 extraction_failed` instead of crashing on download) |

## Regression Test Results
- **Backend pytest (`backend/.venv/bin/pytest -q`)**: **`161 passed in 0.44s`** (YouTube, Instagram, TikTok, Facebook, security, image extraction, ZIP builder, and API routes).
- **Frontend TypeScript (`frontend$ npx tsc --noEmit`)**: **Exit 0 (zero errors)**.
- **Unchanged**: `youtube.py`, `instagram.py`, `tiktok.py`, `base.py`, API routes, frontend components.
