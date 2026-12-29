# 05_YOUTUBE_EXTRACTION_DIAGNOSTICS.md

## Local `YouTubeExtractor` Configuration (`backend/app/extractors/youtube.py`)
- **Inherits**: `BasePlatformExtractor` (`backend/app/extractors/base.py:72`).
- **Allowed extractors**: `[r"(?i)^youtube(:.*)?$"]` (`youtube.py:30-31`).
- **Extractor args**: `{"youtube": {"skip": ["translated_subs"]}}` (`youtube.py:48`). No hardcoded `player_client` overrides.
- **JS runtime**: `{"deno": {"path": self.deno_bin}}` (`youtube.py:51`).
- **Cookies / Auth**: None configured (strictly unauthenticated public access).
- **Proxy**: None configured in `youtube.py` or `base.py`.
- **Headers / User-Agent**: Uses `yt-dlp` defaults (no custom stale User-Agent).
- **Timeouts**: `inspect_timeout_seconds` default `35` (socket timeout capped at `min(timeout, 25)` in `base.py:254`, `asyncio.wait_for(..., timeout=timeout + 5)` in `base.py:303`).
- **Retries**: `retries=2`, `fragment_retries=2`, `extractor_retries=2` (`base.py:155-157`).

## Error Classification Gap
- In the **local** codebase (`base.py:191-195`), `"sign in to confirm"` is grouped together with `"private"`, `"login required"`, `"members-only"`, `"requires authentication"`, and `"cookies"` under `403 AccessRestrictedError`.
- In **production**, the API returns:
  ```json
  {
    "error": "Youtube is temporarily restricting automated requests from this server. Please try again later.",
    "code": "platform_bot_verification"
  }
  ```
  with HTTP `502`. Because that string is absent locally, the exact trigger condition on the VPS could not be inspected in source — it must be checked directly on the VPS via `journalctl` / Supervisor logs.
- Note that `app_error_handler` (`main.py:132-135`) logs `exc.details` at `WARNING` level in production while omitting `details` from the client JSON response.

## Retry Behavior Note
`extractor_retries=2` retries failed extraction calls even on non-transient bot-verification responses, which increases request volume from an already-flagged datacenter IP without improving success rate.
