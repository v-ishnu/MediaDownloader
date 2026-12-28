# SERVICE_INTEGRATION_REPORT.md

- **yt-dlp (`2026.12.12`) + Deno (`2.9.10`) + `yt-dlp-ejs` (`0.9.0`) + `curl_cffi` (`0.17.1`)**: Verified installed in `backend/.venv`. Impersonation targets active (`Chrome-99`..`Chrome-152`, `Firefox-155`, `Safari-27.0`, `Edge-101`, `Tor-14.5`).
- **FFmpeg (`9.1`) / FFprobe (`9.1`)**: Available at `/opt/homebrew/bin/ffmpeg` for video merging and MP3 conversion; bypassed for ordinary image downloads.
- **Frontend → Backend API**: Uses same-origin `/api/*` rewrite in `next.config.ts` (configurable via `BACKEND_INTERNAL_URL` / `NEXT_PUBLIC_API_BASE_URL`).
- **Live upstream integrations verified earlier in this session**:
  - Instagram profile (`northlane.one`): live inspect + actual HTTP streaming download (`northlane.one_profile.jpg`, `image/jpeg`, `5,457` B, `150×150`).
  - Instagram private profile (`_nav.nidhi_`): live classified as `403 private_profile`.
  - Facebook post (`share/p/1DAv5GD7CZ/`): live classified as `403 login_required`.
  - Facebook profile (`vshnuprkash`): live classified as `403 login_required`.
  - Facebook share post (`share/p/1DBcZYkb6h/`): `yt-dlp` hits legacy Tahoe `404`; `lookaside.fbsbx.com` returns HTML interstitial → honestly rejected (`502 extraction_failed`).
