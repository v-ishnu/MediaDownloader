# 06_SECURITY_AND_REGRESSION_REVIEW.md

## Security Review
- **SSRF / DNS rebinding / Redirect validation**: Strictly enforced in `validate_public_url()` and redirect helpers; untouched.
- **No cookie/credential leakage**: `YouTubeExtractor` uses zero cookies, sessions, or API keys.
- **Production error masking**: `main.py:132-135` strips `exc.details` from HTTP responses when `environment == "production"`, preventing internal traceback or path leaks.
- **Anti-bot compliance**: Do **not** introduce stolen cookies, unauthorized account credentials, CAPTCHA solving, or evasive proxy rotation. Any future YouTube access change must remain transparent, authorized, and compliant.
- **Log hygiene**: Confirm VPS logs redact tokens/IPs when sharing diagnostics externally.

## Cross-Platform Regression Assessment
- **`YouTubeExtractor`** (`youtube.py`) is an isolated adapter inheriting shared options from `BasePlatformExtractor` (`base.py:134-166`).
- Changing shared `base.py` defaults (timeouts, retries, headers, `js_runtimes`) **would** impact `FacebookExtractor`, `InstagramExtractor`, and `TikTokExtractor`.
- Any future fix to retry behavior or bot-verification error mapping must be scoped carefully (e.g., fail-fast without retries for bot-check errors) and verified with the full regression suite (`pytest`: YouTube, Facebook, Instagram, TikTok, security, storage, API).
