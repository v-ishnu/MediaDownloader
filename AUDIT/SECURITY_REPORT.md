# SECURITY_REPORT.md

## Controls Verified
- **SSRF & DNS rebinding**: `validate_public_url()` validates scheme (`http`/`https`), rejects embedded credentials, raw IP literals, non-standard ports, internal hostnames, and asserts every resolved IP is globally routable.
- **Redirect safety**: `resolve_safe_share_redirect()`, `fetch_public_html()`, and `stream_image_to_file()` disable automatic redirects and re-validate every hop against platform/CDN allowlists and login paths.
- **File & MIME validation**: Image downloads validate allowed `Content-Type`, magic-byte signatures (`jpg`, `png`, `webp`, `gif`, `avif`), and per-image / ZIP size caps.
- **Path traversal & tokens**: `TempStorage._assert_inside()` enforces strict containment; tokens use `secrets.token_urlsafe(32)` with regex validation.
- **Active-stream cleanup protection (fixed in audit)**: `StoredArtifact.active_streams` prevents `cleanup_expired()` from deleting files while they are actively being streamed.
- **Security headers**: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy`, and **`Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`** on API responses (added in audit).
- **Rate limiting**: Sliding-window IP rate limiter (global, inspect, download, poll scopes) + trusted-proxy-aware IP extraction.
- **Non-root containers**: Both `backend/Dockerfile` (`appuser`) and `frontend/Dockerfile` (`nextjs`) run non-root; Docker Compose uses `no-new-privileges:true` and `cap_drop: ALL` on backend.
