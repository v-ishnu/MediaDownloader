# ISSUES_AND_FIXES.md

| Priority | Issue | Location | Fix | Verified |
| --- | --- | --- | --- | --- |
| **P0** | Docker Compose Nginx pointed to `127.0.0.1` instead of `backend`/`frontend` DNS names | `docker-compose.yml`, `deploy/nginx/mediaflow.docker.conf` | Added Docker-specific Nginx config and updated Compose mount + `service_healthy` dependency | Config verified |
| **P2** | `TempStorage.cleanup_expired()` could delete an artifact while actively streaming | `backend/app/core/storage.py`, `routes/download.py`, `routes/thumbnail.py` | Added `active_streams` reference counter guarded by `_lock` | Unit tested (`test_storage_and_csp.py`) |
| **P2** | Missing `Content-Security-Policy` header on API responses | `backend/app/main.py` | Added `default-src 'none'; frame-ancestors 'none'` | Unit tested (`test_storage_and_csp.py`) |
| **P3** | Missing `sitemap.xml` and `robots.txt` | `frontend/src/app/sitemap.ts`, `robots.ts` | Added Next.js Metadata routes for all 24 pages | Build verified (29/29 static pages) |
| **P3** | Missing OpenGraph / Twitter default tags | `frontend/src/app/layout.tsx` | Added `openGraph` and `twitter` metadata | Build verified |
