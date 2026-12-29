# 04_LOCAL_VS_PRODUCTION_COMPARISON.md

| Component | Local | Production VPS | Difference | Impact |
| --- | --- | --- | --- | --- |
| Python | `3.12.16` | `3.12.3` | Minor patch diff | Negligible |
| `yt-dlp` | `2026.12.12` | `2026.12.12` | Identical | Rules out version drift |
| `yt-dlp-ejs` | `0.9.0` | Available (`ejs_available: true`) | Exact ver unverified | Not missing |
| Deno | `2.9.10` | Available (`deno_available: true`) | Exact ver unverified | Not missing |
| FFmpeg / FFprobe | `9.1` / `9.1` | Available (`true` / `true`) | Exact ver unverified | Not missing |
| `curl_cffi` | `0.17.1` | Unknown (not in `/api/health`) | Unverified | Low impact for YouTube (primarily Facebook) |
| OS / Arch | macOS arm64 | Ubuntu VPS (likely x86_64) | Expected | Datacenter egress |
| `app_name` | `fastmediadownload Downloader API` | `Fastmediadownload API` | **Code/env drift** | VPS running different commit or `.env` |
| Error code for bot gate | `403 access_restricted` (`base.py:191`) | `502 platform_bot_verification` | **Code drift** | VPS has extra error mapping not in local repo |
| Network egress | Residential / local ISP | Cloud VPS datacenter IP | **Major difference** | Primary suspected trigger for YouTube bot check |
| Proxy config | None | Unknown | Unverified | Check VPS service env (do not print secrets) |
| Environment | Development | `production` | Expected | `app_error_handler` hides `exc.details` in prod |

> No secret environment variable values were printed or recorded.
