# ROOT_CAUSE_AND_FIX.md

## Live-Confirmed Root Cause
- On the VPS, `dQw4w9WgXcQ` succeeds through CLI, `YouTubeExtractor`, and `POST /api/media/inspect` (`2160p`, 49 formats, 1920×1080 thumbnail).
- `xw4ko4WuI0Y` failed with:
  ```text
  ERROR: [youtube] xw4ko4WuI0Y: Sign in to confirm you’re not a bot.
  ```
- Previously, `BasePlatformExtractor._translate_error()` matched `"sign in to confirm"` inside the `"private"` / `"members-only"` branch, returning a misleading `403 access_restricted` (*"This Youtube media is private or requires authentication"*).

## Fix Implemented
- Separated explicit bot-verification messages (`'not a bot'`, straight and curly apostrophes) into `502 platform_bot_verification` with a clear, truthful message.
- Separated upstream HTTP `429` / rate-limit messages into `429 platform_rate_limited`.
- Preserved `403 access_restricted` strictly for private, members-only, login-required, DRM, age-restricted, and geo-restricted videos.

## Remaining Upstream Limitation
This fix improves accuracy, logging, and retry hygiene — it does **not** bypass YouTube's datacenter IP bot verification. Public videos selectively flagged by YouTube (such as `xw4ko4WuI0Y`) may still fail from a cloud VPS IP without unauthorized workarounds (which are intentionally not added).
