# Deploying fastmediadownload on Ubuntu + aaPanel (Production Guide)

This guide covers deploying the unified **fastmediadownload** stack (FastAPI Python 3.12 backend + Next.js 15 frontend + Nginx reverse proxy + SSL) on **Ubuntu 22.04 / 24.04** managed with **aaPanel**.

---

## 1. Prerequisites & Server Specs

- **OS**: Ubuntu 22.04 LTS or 24.04 LTS (x86_64 or arm64)
- **Recommended specs**: 2+ vCPU, 4 GB+ RAM, 30 GB+ SSD (for temporary media/FFmpeg processing)
- **Domain**: DNS `A` record pointing to your server's public IP (e.g., `yourdomain.com`)
- **aaPanel installed**: Install via official aaPanel script if not already installed.

### Install required software inside aaPanel → App Store
1. **Nginx** (1.24+)
2. **PM2 Manager** or **Node.js Version Manager** (install **Node.js 22 LTS**)
3. **Python Manager** (optional; we use a standard venv with Python 3.12+)
4. **Supervisor Manager** (recommended to keep the FastAPI backend running)

---

## 2. Install System Dependencies (SSH)

Connect via SSH and install **FFmpeg**, **FFprobe**, **Python 3.12**, and **Deno** (required for `yt-dlp` YouTube JS challenges):

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl unzip ffmpeg ca-certificates build-essential python3.12 python3.12-venv python3.12-dev
```

Install **Deno** globally:

```bash
curl -fsSL https://deno.land/install.sh | sudo DENO_INSTALL=/usr/local sh
deno --version
ffmpeg -version | head -n 1
ffprobe -version | head -n 1
python3.12 --version
```

> If your Ubuntu version does not include `python3.12` in default apt repositories (e.g. Ubuntu 22.04), add the deadsnakes PPA first:
> ```bash
> sudo add-apt-repository ppa:deadsnakes/ppa -y && sudo apt update
> sudo apt install -y python3.12 python3.12-venv python3.12-dev
> ```

---

## 3. Upload / Clone Project

Place the project in `/www/wwwroot/fastmediadownload`:

```bash
sudo mkdir -p /www/wwwroot/fastmediadownload
sudo chown -R $USER:$USER /www/wwwroot/fastmediadownload
cd /www/wwwroot/fastmediadownload
# Either git clone your repo here, or upload via aaPanel Files
git clone <YOUR_REPO_URL> .
```

Ensure temporary storage directories exist:

```bash
mkdir -p /www/wwwroot/fastmediadownload/backend/temp/jobs
mkdir -p /www/wwwroot/fastmediadownload/backend/temp/thumbnails
```

---

## 4. Backend Setup (FastAPI + Python 3.12 + yt-dlp + curl_cffi)

```bash
cd /www/wwwroot/fastmediadownload/backend
python3.12 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

Verify key packages and impersonation targets:

```bash
python -c "import fastapi, yt_dlp, curl_cffi; print('fastapi:', fastapi.__version__, 'yt-dlp:', yt_dlp.version.__version__, 'curl_cffi:', curl_cffi.__version__)"
python -m yt_dlp --list-impersonate-targets | head -n 10
```

Create production `.env`:

```bash
cp .env.example .env
nano .env
```

Recommended production values in `backend/.env`:

```env
ENVIRONMENT=production
HOST=127.0.0.1
PORT=8000
LOG_LEVEL=INFO

# Replace with your real domain (comma-separated if multiple)
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
TRUSTED_PROXIES=127.0.0.1,::1

TEMP_DIR=/www/wwwroot/fastmediadownload/backend/temp
MAX_CONCURRENT_JOBS=3
MAX_QUEUE_SIZE=20
MAX_FILE_SIZE_MB=2048
MAX_IMAGE_SIZE_MB=25
MAX_IMAGE_COUNT=30
MAX_ZIP_SIZE_MB=150
FILE_TTL_SECONDS=600
THUMBNAIL_TTL_SECONDS=900
JOB_TTL_SECONDS=900
CLEANUP_INTERVAL_SECONDS=60

# Optional explicit paths if not in default PATH
FFMPEG_BIN=/usr/bin/ffmpeg
FFPROBE_BIN=/usr/bin/ffprobe
DENO_BIN=/usr/local/bin/deno
```

> **Important**: Keep `--workers 1` in Uvicorn because job tracking and rate-limiting buckets live in memory inside the process.

Quick smoke test:

```bash
uvicorn app.main:app --host 127.0.0.1 --port 8000 --workers 1 --proxy-headers
# In another SSH terminal:
curl http://127.0.0.1:8000/api/health
```

Stop with `Ctrl+C` once healthy.

---

## 5. Keep Backend Running (aaPanel Supervisor or systemd)

### Option A: aaPanel → App Store → Supervisor Manager (Easiest)
Click **Add Daemon**:
- **Name**: `fastmediadownload-backend`
- **Run User**: `www` (or your non-root deploy user — ensure it owns `backend/temp`)
- **Run Dir**: `/www/wwwroot/fastmediadownload/backend`
- **Start Command**:
  ```bash
  /www/wwwroot/fastmediadownload/backend/.venv/bin/uvicorn app.main:app --host 127.0.0.1 --port 8000 --workers 1 --proxy-headers
  ```
- **Processes**: `1`

### Option B: `systemd` Service
You can adapt [deploy/systemd/fastmediadownload-backend.service](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/deploy/systemd/fastmediadownload-backend.service):

```bash
sudo nano /etc/systemd/system/fastmediadownload-backend.service
```

```ini
[Unit]
Description=fastmediadownload FastAPI Backend
After=network.target

[Service]
Type=simple
User=www
Group=www
WorkingDirectory=/www/wwwroot/fastmediadownload/backend
Environment=PATH=/www/wwwroot/fastmediadownload/backend/.venv/bin:/usr/local/bin:/usr/bin:/bin
ExecStart=/www/wwwroot/fastmediadownload/backend/.venv/bin/uvicorn app.main:app --host 127.0.0.1 --port 8000 --workers 1 --proxy-headers
Restart=always
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

Enable & start:

```bash
sudo chown -R www:www /www/wwwroot/fastmediadownload/backend/temp
sudo systemctl daemon-reload
sudo systemctl enable --now fastmediadownload-backend
sudo systemctl status fastmediadownload-backend
```

---

## 6. Frontend Setup (Next.js 15 Production Build)

```bash
cd /www/wwwroot/fastmediadownload/frontend
cp .env.example .env.local
nano .env.local
```

Recommended production values in `frontend/.env.local`:

```env
# Leave empty when served behind Nginx on the same domain (recommended)
NEXT_PUBLIC_API_BASE_URL=
BACKEND_INTERNAL_URL=http://127.0.0.1:8000

# Replace with your real production domain (used for sitemap.xml, robots.txt, canonical URLs)
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# Google AdSense (keep disabled until approved with real ca-pub-* ID)
NEXT_PUBLIC_ADSENSE_ENABLED=false
NEXT_PUBLIC_ADSENSE_CLIENT_ID=
NEXT_PUBLIC_ADSENSE_SLOT_HOME_TOP=
NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID=
NEXT_PUBLIC_ADSENSE_SLOT_TOOL_INTRO=
NEXT_PUBLIC_ADSENSE_SLOT_TOOL_AFTER=
```

Install dependencies and build:

```bash
npm ci
npm run build
```

> Requires internet access during the first build so `next/font/google` can download `Outfit` and `Plus Jakarta Sans`.

Keep the frontend running using **aaPanel → Website → Node project** or **Supervisor**:
- **Run Dir**: `/www/wwwroot/fastmediadownload/frontend`
- **Start Command**:
  ```bash
  npm run start -- -H 127.0.0.1 -p 3000
  ```
- Verify locally:
  ```bash
  curl -I http://127.0.0.1:3000
  ```

---

## 7. Nginx Site + SSL in aaPanel

1. Go to **aaPanel → Website → Add site**:
   - **Domain**: `yourdomain.com` (add `www.yourdomain.com` if desired)
   - **PHP Version**: `Pure Static`
2. Open the site → **SSL → Let's Encrypt** → Apply certificate and enable **Force HTTPS**.
3. Open the site → **Config** and configure Nginx reverse proxy inside the `server { ... }` block (or adapt [deploy/nginx/fastmediadownload.conf](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/deploy/nginx/fastmediadownload.conf)):

```nginx
    server_tokens off;
    client_max_body_size 1m;

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header Referrer-Policy "no-referrer" always;
    add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;

    # Backend API (disable buffering so media streams directly to clients)
    location /api/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_buffering off;
        proxy_request_buffering off;
        proxy_read_timeout 300s;
        proxy_send_timeout 300s;
    }

    # Next.js frontend
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
```

Save and reload Nginx from aaPanel (or `sudo nginx -t && sudo systemctl reload nginx`).

---

## 8. Firewall (aaPanel Security / UFW)

Only expose these ports publicly:
- `80` (HTTP → redirected to HTTPS)
- `443` (HTTPS)
- Your SSH port
- Your aaPanel panel port (restrict by IP if possible)

**Do NOT open ports `3000` or `8000` publicly** — both bind to `127.0.0.1` and are accessed strictly through Nginx.

---

## 9. Post-Deployment Verification Checklist

```bash
# 1. Health endpoint over HTTPS
curl https://yourdomain.com/api/health

# 2. Frontend pages
curl -I https://yourdomain.com/
curl -I https://yourdomain.com/instagram-profile-picture-downloader
curl -I https://yourdomain.com/youtube-video-downloader

# 3. SEO endpoints
curl https://yourdomain.com/robots.txt
curl https://yourdomain.com/sitemap.xml | head -n 20
```

Verify in `/api/health` JSON:
- `"status": "ok"`
- `"ffmpeg_available": true`
- `"ffprobe_available": true`
- `"deno_available": true`
- `"ejs_available": true`
- `"python_version"` starts with `3.12`

---

## 10. Updating the Deployment

```bash
cd /www/wwwroot/fastmediadownload
git pull

# Backend
cd backend && source .venv/bin/activate
pip install -r requirements.txt
pip install -U "yt-dlp[default,curl-cffi]"  # keep yt-dlp current for platform changes
sudo systemctl restart fastmediadownload-backend    # or restart in aaPanel Supervisor

# Frontend
cd ../frontend
npm ci && npm run build
# Restart Node/Supervisor process for frontend
```

---

## 11. Troubleshooting

| Symptom | Cause / Fix |
| --- | --- |
| `502 Bad Gateway` on `/api/*` | Backend not running or wrong port. Check `sudo systemctl status fastmediadownload-backend` and `journalctl -u fastmediadownload-backend -n 50`. |
| `ffmpeg_available: false` or `deno_available: false` | Set explicit `FFMPEG_BIN`, `FFPROBE_BIN`, `DENO_BIN` in `backend/.env` and restart backend. |
| Large downloads cut off mid-stream | Ensure `proxy_buffering off;` and `proxy_read_timeout 300s;` are set inside `location /api/` in Nginx. |
| `Permission denied` writing `temp/` | Run `sudo chown -R www:www /www/wwwroot/fastmediadownload/backend/temp`. |
| `sitemap.xml` shows `fastmediadownload.local` | Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in `frontend/.env.local`, rebuild (`npm run build`), and restart frontend. |
| AdSense not showing | Expected until approved. Place your real `ads.txt` in `frontend/public/ads.txt`, set `NEXT_PUBLIC_ADSENSE_ENABLED=true` + real IDs, rebuild, and restart. |
