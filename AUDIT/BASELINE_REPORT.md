# BASELINE_REPORT.md

## Discovered Runtime Versions
| Component | Version |
| --- | --- |
| Python | `3.12.16` (`backend/.venv/bin/python`) |
| Node.js / npm | `v26.13.1` / `11.20.0` |
| FastAPI | `0.169.1` |
| Uvicorn | `0.58.0` |
| Pydantic / pydantic-settings | `2.14.4` / `2.16.4` |
| httpx | `0.29.0` |
| yt-dlp / yt-dlp-ejs | `2026.12.12` / `0.9.0` |
| curl_cffi | `0.17.1` |
| Deno | `2.9.10` |
| FFmpeg / FFprobe | `9.1` / `9.1` |
| pytest / pytest-asyncio | `8.4.2` / `0.26.0` |

## Baseline Checks (Before Audit Fixes)
- **Backend pytest**: `162 passed in 0.45s`
- **Frontend `tsc --noEmit`**: Exit 0 (0 errors)
- **Git status**: Existing user/session changes preserved (`facebook.py`, `requirements.txt`, `pyproject.toml`, `Header.tsx`, `Footer.tsx`, 23 App Router tool pages).
