# DEPLOYMENT_REPORT.md

## Critical Issue Found & Fixed (P0)
- **Bug**: `docker-compose.yml` previously mounted `deploy/nginx/mediaflow.conf`, whose upstreams were hardcoded to `127.0.0.1:8000` and `127.0.0.1:3000`. Inside the `nginx` container, `127.0.0.1` resolves to the nginx container itself, causing `502 Bad Gateway` for all traffic.
- **Fix**:
  - Added [mediaflow.docker.conf](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/deploy/nginx/mediaflow.docker.conf) using Docker DNS hostnames `backend:8000` and `frontend:3000`.
  - Updated [docker-compose.yml](file:///Users/vishnu/Debuggers/Apps/Media_Downloader/docker-compose.yml) to mount `mediaflow.docker.conf` and wait for `backend` with `condition: service_healthy`.
  - Preserved `deploy/nginx/mediaflow.conf` untouched for single-server VPS/systemd deployments.

## Remaining Deployment Notes
- Configure TLS termination (e.g., Certbot / Caddy / Cloudflare) before exposing port 443 in production.
- Set `NEXT_PUBLIC_SITE_URL` to your real production domain so `sitemap.xml` and `robots.txt` emit canonical URLs.
- Set `ALLOWED_ORIGINS` and `TRUSTED_PROXIES` accurately in your production `.env`.
