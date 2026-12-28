# fastmediadownload — Multi-Platform Video & Audio Downloader

Public, zero-authentication media downloader supporting publicly accessible **YouTube**, **Facebook**, and **Instagram** links. Built with a **single unified Python FastAPI extraction backend** and a **Next.js + React + TypeScript + Tailwind CSS** frontend.

> **Responsible use:** fastmediadownload only processes publicly accessible media through permitted means. It does not support authentication cookies, private-content bypasses, DRM circumvention, or official platform API keys.

## Architecture

- **Frontend (`frontend/`)**: Next.js 15, React 19, TypeScript, Tailwind CSS v4.
  - Universal URL input with instant client-side platform/content-type detection.
  - Real extracted formats & resolutions only (no hardcoded fake options).
  - Live job status polling, thumbnail preview/download, MP4/MP3/Original tabs, mobile-first layout.
  - Zero login, registration, profile, or subscription UI.
- **Backend (`backend/`)**: Single Python 3.12+ FastAPI service.
  - Unified `UnifiedExtractorEngine` dispatching to platform adapters (`YouTubeExtractor`, `FacebookExtractor`, `InstagramExtractor`) implementing `BasePlatformExtractor`.
  - Shared `FFmpegWrapper` & `MediaProcessor` using safe argument-array subprocess execution (never `shell=True`).
  - Background job queue with concurrency semaphore (`MAX_CONCURRENT_JOBS`) and chunked `StreamingResponse` downloads.
  - Security controls: strict domain allowlist, scheme/port/credential checks, DNS resolution & private-IP blocking (IPv4/IPv6 + IPv4-mapped IPv6), redirect re-validation on thumbnail proxy fetches, IP sliding-window rate limiter, opaque random download tokens, path-traversal protection, and automatic TTL cleanup.

## Backend API

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/media/inspect` | Validate URL, detect platform/type, cache thumbnail, return real available formats & resolutions |
| `POST` | `/api/media/download` | Enqueue background download/conversion job (`url`, `format_id`, `conversion`) |
| `GET` | `/api/media/status/{job_id}` | Poll job progress and retrieve opaque download token once ready |
| `GET` | `/api/media/file/{token}` | Stream processed media file via chunked response |
| `GET` | `/api/media/thumbnail/{token}` | Stream cached thumbnail (`?download=true` forces attachment) |
| `GET` | `/api/health` | Health check, FFmpeg/FFprobe availability, `yt-dlp` version, active/queued jobs, free disk |

## Local Development

### Prerequisites
- Python 3.12+
- FFmpeg & FFprobe in `PATH`
- Node.js 20+ and npm

### 1. Start Backend
```bash
cd backend
cp .env.example .env
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload --port 8000
```

Run backend tests:
```bash
pytest -q
```

### 2. Start Frontend
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. Next.js automatically rewrites `/api/*` to `http://127.0.0.1:8000/api/*` when `NEXT_PUBLIC_API_BASE_URL` is empty.

## Ubuntu VPS Deployment (Nginx + systemd)

1. Install system packages: `sudo apt install python3.12 python3.12-venv ffmpeg nginx nodejs npm`
2. Place repo at `/opt/fastmediadownload`, configure `backend/.env`, create `.venv`, and install `requirements.txt`.
3. Install `deploy/systemd/fastmediadownload-backend.service`, run `systemctl enable --now fastmediadownload-backend`.
   - Note: Keep `--workers 1` when using the default in-memory job store & rate limiter. Add Redis only if running multiple workers/replicas.
4. Build and run the frontend (`npm run build && npm start` or via a systemd unit / PM2).
5. Install `deploy/nginx/fastmediadownload.conf` into `/etc/nginx/sites-available/`, update `server_name`, enable TLS with Certbot, and reload Nginx.

## Optional Docker Deployment

```bash
docker compose up --build -d
```
# MediaDownloader
