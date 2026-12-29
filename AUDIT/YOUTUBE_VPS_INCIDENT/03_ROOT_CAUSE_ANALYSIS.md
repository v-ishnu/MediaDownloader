# 03_ROOT_CAUSE_ANALYSIS.md

Ranked by likelihood and available evidence.

## 1. YouTube Datacenter / VPS IP Reputation Bot Verification — **Confidence: High**
- **Evidence**:
  - Production `/api/health` confirms `python_version: 3.12.3`, `yt_dlp_version: 2026.12.12`, `deno_available: true`, `ejs_available: true`, `ffmpeg_available: true`, `ffprobe_available: true`.
  - Production returns `"code": "platform_bot_verification"` with `"Youtube is temporarily restricting automated requests from this server. Please try again later."`
  - Unauthenticated requests from cloud/VPS datacenter IP ranges are routinely challenged by YouTube with `"Sign in to confirm you're not a bot"`.
- **Source reference**: `backend/app/extractors/base.py:191` (local) / VPS-modified `_translate_error()`.
- **What would confirm/eliminate**: Inspecting the raw `yt-dlp` error line in VPS backend logs (`Extraction failure [youtube] ... error=...`).

## 2. Retry Amplification (`extractor_retries=2`, `retries=2`) — **Confidence: Medium**
- **Evidence**: `backend/app/extractors/base.py:155-157` sets `retries: 2`, `fragment_retries: 2`, `extractor_retries: 2`. Repeatedly retrying requests against a flagged IP does not resolve bot challenges and can prolong upstream throttling.
- **What would confirm/eliminate**: Checking VPS logs for duplicate outbound attempts per `/api/media/inspect` call.

## 3. Local-vs-Production Code Drift — **Confidence: High (confirmed fact, contributing to diagnostic ambiguity)**
- **Evidence**:
  - `platform_bot_verification` does not exist in local `backend/app/` or `frontend/src/`.
  - Production `/api/health` reports `app_name: "Fastmediadownload API"` vs local `"fastmediadownload Downloader API"`.
- **Impact**: Local repo cannot show the exact string-matching condition used on the VPS to emit `platform_bot_verification`.

## 4. Missing Deno / `yt-dlp-ejs` / FFmpeg — **Confidence: Eliminated**
- **Evidence**: Live production `/api/health` reports `deno_available: true`, `ejs_available: true`, `ffmpeg_available: true`, `ffprobe_available: true`.

## 5. Nginx Reverse Proxy 502 — **Confidence: Eliminated**
- **Evidence**: Response contains structured FastAPI JSON and `Access-Control-Allow-Origin: https://fastmediadownload.com`.

## 6. Unverified: IPv6 / NAT64 / `curl_cffi` Differences
- Cannot be confirmed without VPS shell access.
