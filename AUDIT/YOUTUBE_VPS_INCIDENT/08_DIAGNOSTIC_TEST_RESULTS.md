# 08_DIAGNOSTIC_TEST_RESULTS.md

## Executed Read-Only Commands

### 1. Search local repo for `platform_bot_verification`
- **Command**: `grep -rn "platform_bot_verification\|restricting automated\|bot" backend/app/ frontend/src/`
- **Environment**: Local macOS workspace
- **Result**: **0 matches** for `platform_bot_verification` or `"restricting automated"` (only unrelated matches: `robots.ts`, `GoogleAdSense.tsx`, `MediaResults.tsx` `bottom-2`, `tool-pages.ts` `both`).
- **Interpretation**: Confirmed code drift — the VPS is running code containing `platform_bot_verification` that is not in the local working tree.
- **Status**: **Confirmed**

### 2. Local git history
- **Command**: `git log -n 10 --oneline`
- **Environment**: Local macOS workspace
- **Result**: Latest local commit is `cf17933 (HEAD -> main, origin/main) Fix Issue and Improvise UI`.
- **Status**: **Pass**

### 3. Local dependency inventory
- **Command**: `backend/.venv/bin/python -c "..."` (checked `sys.version`, `importlib.metadata`, `shutil.which`)
- **Environment**: Local `backend/.venv` (macOS arm64)
- **Result**: `python: 3.12.16`, `fastapi: 0.169.1`, `uvicorn: 0.58.0`, `yt-dlp: 2026.12.12`, `yt-dlp-ejs: 0.9.0`, `curl-cffi: 0.17.1`, `httpx: 0.29.0`, `pydantic: 2.14.4`, `deno: 2.9.10`, `ffmpeg: 9.1`, `ffprobe: 9.1`.
- **Status**: **Pass**

### 4. Read-only production health check
- **Command**: `curl -sS --max-time 10 https://api.fastmediadownload.com/api/health`
- **Environment**: Outbound HTTPS read-only request
- **Result**:
  ```json
  {"status":"ok","app_name":"Fastmediadownload API","environment":"production","uptime_seconds":476.58,"ffmpeg_available":true,"ffprobe_available":true,"deno_available":true,"ejs_available":true,"python_version":"3.12.3","yt_dlp_version":"2026.12.12","active_jobs":0,"queued_jobs":0,"max_concurrent_jobs":3,"disk_free_mb":86347.9}
  ```
- **Interpretation**: Production backend is healthy with `deno`, `yt-dlp-ejs`, `ffmpeg`, `ffprobe`, Python `3.12.3`, and `yt-dlp 2026.12.12` all available. Rules out missing JS runtime/binary errors. Also confirms `app_name` differs from local (`"fastmediadownload Downloader API"`).
- **Status**: **Pass**

## Recommended Tests (Not Executed — Require VPS Shell Access)
- Inspect VPS `journalctl -u <service> -n 100` / Supervisor log for exact `Extraction failure [youtube]` line (redact sensitive values).
- Run `git rev-parse HEAD` and `git status` on the VPS to locate the source of `platform_bot_verification`.
- Verify `curl_cffi` inside the production `.venv`.
- Check whether VPS outbound traffic defaults to IPv4 or IPv6 (without evading YouTube restrictions).
