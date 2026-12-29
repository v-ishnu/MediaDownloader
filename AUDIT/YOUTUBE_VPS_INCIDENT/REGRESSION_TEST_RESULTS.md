# REGRESSION_TEST_RESULTS.md

## Executed Locally
- **Backend (`backend/.venv/bin/pytest -q`)**: **`168 passed, 1 warning in 0.41s`**
  - YouTube: normal video, Shorts, diagnostics, bot verification (straight & curly apostrophe), rate limit (`429`), members-only (`403`), private (`403`), DRM (`403`), unavailable (`404`), page reload (`502`), timeout (`504`), max file size (`413`).
  - Facebook, Instagram, TikTok, URL detector, format selector, security/SSRF, storage active-stream protection, API routes, CSP header: **all passed**.
- **Frontend (`cd frontend && npx tsc --noEmit`)**: **Exit 0** (0 errors).

## Executed Previously on VPS (Read-Only)
- `yt-dlp --no-download "https://www.youtube.com/watch?v=dQw4w9WgXcQ"` → **PASS** (`401+251`)
- `YouTubeExtractor.extract_info("dQw4w9WgXcQ")` → **PASS** (`49 formats`)
- `POST https://api.fastmediadownload.com/api/media/inspect` (`dQw4w9WgXcQ`) → **PASS** (`2160p`, `1920×1080` thumbnail)
- `yt-dlp --no-download "https://youtu.be/xw4ko4WuI0Y?si=pTLmWtHpk3k3NMWV"` → **Upstream bot check confirmed** (`Sign in to confirm you’re not a bot.`)

## Not Yet Executed
- Re-deploying this local `base.py` commit to the VPS and re-testing `xw4ko4WuI0Y` through the live API to verify it now returns `502 platform_bot_verification`.
