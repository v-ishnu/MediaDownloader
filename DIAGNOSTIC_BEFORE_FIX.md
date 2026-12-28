# DIAGNOSTIC_BEFORE_FIX.md

Generated before modifying any source code, configuration, dependencies, or frontend files.

## Environment Snapshot

| Component | Value |
| --- | --- |
| Python Interpreter | `/Users/vishnu/Debuggers/Apps/Media_Downloader/backend/.venv/bin/python` |
| Python Version | `3.12.16` |
| FastAPI Version | `0.169.1` |
| yt-dlp Version | `2026.12.12` |
| `curl_cffi` Version | **NOT INSTALLED** (`No module named 'curl_cffi'`) |
| Impersonation Targets | `Tor`, `Edge`, `Firefox`, `Safari`, `Chrome` — **all unavailable** (`curl_cffi` missing) |
| FFmpeg Version | `9.1` (`/opt/homebrew/bin/ffmpeg`) |
| Git Status | Clean |
| Baseline Pytest | `159 passed in 0.36s` |

## Pre-Fix Live Reproduction Matrix

| Test | Result | Exact failure stage | Evidence |
| --- | --- | --- | --- |
| Instagram profile (`northlane.one`) | **PASS** | None | `content_type=profile_picture`, `method=public_html_json`, `tier=standard`, `preview_ok=True` |
| Instagram profile picture download | **PASS** | None | `northlane.one_profile.jpg`, `image/jpeg`, magic=`jpg`, `5,457` B, `150×150` |
| Facebook profile (`vshnuprkash`) | **FAIL** | `FacebookExtractor.extract_images` | HTTP `200` (321,403 B) with `og:image=0`, `profilePicLarge=False`, `coverPhoto=False`; raised `403 AccessRestrictedError` |
| Facebook profile picture download | **BLOCKED** | Upstream omitted image | No profile image URL exposed in unauthenticated HTML |
| Facebook share post (`share/p/1DBcZYkb6h`) | **PARTIAL** | `yt-dlp` Tahoe endpoint + `lookaside.fbsbx.com` | `yt-dlp` warned `chrome-99` unavailable and returned `HTTP 404` on `pfbid...`; OpenGraph fallback extracted `lookaside.fbsbx.com` |
| Facebook canonical post (`.../posts/pfbid.../`) | **PARTIAL** | `lookaside.fbsbx.com` returns HTML | Canonical URL returns `200 OK` (650,945 B) with `og:image` on `lookaside.fbsbx.com`, which returns `Content-Type: text/html` for both Chrome (388 B) and crawler (37,541 B) UAs |
| Facebook media download | **FAIL** | `stream_image_to_file` | `ExtractionError: Rejected non-image response content-type: text/html.` |
| Impersonation (`yt-dlp --list-impersonate-targets`) | **UNAVAILABLE** | Missing dependency | `curl_cffi` is not installed in `backend/.venv` |

## Exact Exceptions & Stack Traces

### B. Facebook Profile (`https://www.facebook.com/vshnuprkash/`)
```
AccessRestrictedError: Facebook did not expose a publicly accessible profile picture or cover photo for this URL. The page or profile may be private or require logging in.
  app/core/extractor.py:176 -> collection = await adapter.extract_images(...)
  app/extractors/facebook.py:213 -> raise AccessRestrictedError(...)
```

### C. Facebook Share Post (`https://www.facebook.com/share/p/1DBcZYkb6h/`)
```
[facebook] The extractor is attempting impersonation, but none of these impersonate targets are available: chrome-99.
ERROR: [facebook] pfbid02VBgGGdCEAqGu64CxqVj17LNjMCQGbx6mei2Nw3yhoaGnSXMRzVHtp3Y1mYBaakm6l: Unable to download webpage: HTTP Error 404: Not Found
  yt_dlp/extractor/facebook.py:827 -> tahoe_data = self._download_webpage(...)

Fallback download failure:
ExtractionError: Rejected non-image response content-type: text/html.
```

## Proven Root Causes to Fix
1. **Do NOT return `lookaside.fbsbx.com` HTML-only URLs as downloadable images**: In `FacebookExtractor.extract_images()`, `lookaside.fbsbx.com` serves `text/html` instead of image bytes. Returning it in `InspectResponse.images` caused a false-positive `INSPECT: OK` followed by a guaranteed download failure.
2. **Facebook profile (`vshnuprkash`)**: Unauthenticated HTML (`200 OK`, 321 KB) exposes zero image URLs (`og:image`, `profilePicLarge`, `coverPhoto` all absent). Raise an honest `502` / `profile_picture_unavailable` instead of blaming privacy (`403`) when no private/login marker was confirmed.
3. **Impersonation (`curl_cffi`)**: Check whether installing `curl_cffi` in `backend/.venv` resolves `chrome-99` warning and enables `yt-dlp`'s Facebook extractor on canonical `pfbid...` posts.
