# ERROR_CLASSIFICATION.md

| Upstream Condition | HTTP Status | Error Code | Retryable |
| --- | ---: | --- | --- |
| YouTube bot verification (`Sign in to confirm you're/’re not a bot`) | `502` | `platform_bot_verification` | No |
| Rate limiting (`HTTP Error 429`, `too many requests`, `rate limit`) | `429` | `platform_rate_limited` | Yes |
| Private / members-only / login required / DRM / age / geo | `403` | `access_restricted` | No |
| Deleted / unavailable (`Video unavailable`, `404`, `has been removed`) | `404` | `media_unavailable` | No |
| Extraction timeout | `504` | `extraction_timeout` | Yes |
| Page reload warning (`the page needs to be reloaded`) | `502` | `upstream_page_reload` | Yes |
| Unsupported URL | `400` | `unsupported_media_url` | No |
| Unknown extraction failure | `502` | `extraction_failed` | Unknown |

> Note: Generic `"sign in"` (e.g., `"Private video. Sign in if you've been granted access."`) continues to map to `403 access_restricted` — never to `platform_bot_verification`.
