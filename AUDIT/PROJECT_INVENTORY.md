# PROJECT_INVENTORY.md

Repository: `/Users/vishnu/Debuggers/Apps/Media_Downloader`

## Architecture Summary
- **Backend**: Unified Python FastAPI API (`backend/app/main.py`) with platform adapters (`youtube.py`, `facebook.py`, `instagram.py`, `tiktok.py`), shared `UnifiedExtractorEngine`, `TempStorage` (TTL + active-stream ref counting), `FFmpegWrapper`, `MediaProcessor`, `image_extractor.py`, `image_processor.py`, `DownloadService`, `CleanupService`, and `RateLimitService`.
- **Frontend**: Next.js 15.5.31 App Router (`frontend/src/app/`) with preserved homepage (`/`), 23 dedicated static tool pages, `sitemap.ts`, `robots.ts`, `Header` (platform dropdowns + mobile drawer), `Footer` (4-column directory), `MediaResults`, and `ImageMediaResults`.
- **Infrastructure**: `docker-compose.yml`, `backend/Dockerfile`, `frontend/Dockerfile`, `deploy/nginx/mediaflow.conf` (VPS/systemd), `deploy/nginx/mediaflow.docker.conf` (Docker Compose — added in audit), `deploy/systemd/mediaflow-backend.service`.

## API Endpoints
- `GET /api/health` — runtime, dependency, job, and disk status.
- `POST /api/media/inspect` — URL validation, SSRF check, detection, metadata/format/image inspection.
- `POST /api/media/download` — async job creation (`original`, `mp4`, `mp3`, `zip`, `item_index`, `image_role`).
- `GET /api/media/status/{job_id}` — job polling with progress, metadata, and download token.
- `GET /api/media/file/{token}` — chunked streaming download with safe `Content-Disposition`.
- `GET /api/media/thumbnail/{token}` — inline preview or forced attachment download.
