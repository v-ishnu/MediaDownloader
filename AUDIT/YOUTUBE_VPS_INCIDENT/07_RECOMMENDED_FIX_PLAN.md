# 07_RECOMMENDED_FIX_PLAN.md

> **No fixes have been implemented.** This plan awaits explicit approval.

## P0 — Confirm Exact Production Evidence & Align Repo Drift
- **Location**: VPS backend repository & Supervisor/systemd logs (no code edit yet).
- **Action**:
  1. Compare `git rev-parse HEAD` and `git status` on the VPS against local commit `cf17933` (`main`).
  2. Read the exact `Extraction failure [youtube]` log line (redacting any sensitive values) to verify the raw `yt-dlp` error string that triggered `platform_bot_verification`.
  3. Check VPS outbound IP family (IPv4 vs IPv6) and `curl_cffi` installation status.
- **Why**: Eliminates uncertainty caused by confirmed local-vs-VPS code drift.
- **VPS change required**: Read-only inspection only.

## P1 — Address Root Cause (Depending on P0 Confirmation)
- **If VPS log confirms YouTube datacenter IP bot check (`"Sign in to confirm you're not a bot"`)**:
  - Do **not** add stealth bypasses, stolen cookies, or CAPTCHA solvers.
  - Evaluate compliant options:
    - Confirm whether the VPS IPv6 vs IPv4 egress behaves differently (legitimate network configuration check).
    - Clearly surface an honest, actionable user-facing message distinguishing datacenter bot restriction (`platform_bot_verification`) from private/deleted videos.
    - Consider hosting/egress from a non-flagged network or explicitly documented user-side alternatives where permitted.
- **If VPS code drift is unintentional**:
  - Sync deployment to a single tracked Git commit.
- **Regression tests required**: Full `backend/.venv/bin/pytest -q` covering YouTube, Facebook, Instagram, TikTok, security, and API routes.

## P2 — Fail Fast on Non-Retryable Bot-Verification Errors
- **Location**: `backend/app/extractors/base.py` (`_base_ydl_opts` / `_translate_error`).
- **Action**: Avoid wasting retries (`extractor_retries=2`) when YouTube immediately returns a bot-verification or private/login error.
- **Side effects**: Lowers unnecessary request bursts from the VPS IP; must preserve retry behavior for transient socket/network errors on all 4 platforms.
- **Regression tests**: Unit tests verifying retries are skipped on bot/login errors and preserved for transient network timeouts.

## P3 — Monitoring & Diagnostics Visibility
- **Location**: `backend/app/schemas/download.py` / `health` route (optional future enhancement).
- **Action**: Include `curl_cffi_available` and deployed Git commit SHA in `/api/health` (non-sensitive metadata only) and track structured error code counters (`platform_bot_verification`, `rate_limited`, `extraction_timeout`).
- **VPS change required**: Redeploy after code review.
