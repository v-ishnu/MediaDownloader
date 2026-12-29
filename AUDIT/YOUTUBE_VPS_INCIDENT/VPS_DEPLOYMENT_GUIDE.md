# VPS_DEPLOYMENT_GUIDE.md (AlmaLinux 9 + aaPanel)

```bash
# 1. Capture rollback point
cd /www/wwwroot/fastmediadownload
git rev-parse HEAD > /tmp/fmd_prev_commit.txt
git status

# 2. Pull reviewed changes
git pull origin main

# 3. Verify backend tests
cd backend
.venv/bin/pytest -q

# 4. Restart only the backend service (Supervisor / systemd)
systemctl restart fastmediadownload-backend   # or restart in aaPanel Supervisor

# 5. Smoke-test health + working YouTube video + bot-checked video
curl -sS https://api.fastmediadownload.com/api/health
curl -sS -X POST https://api.fastmediadownload.com/api/media/inspect \
  -H "Content-Type: application/json" \
  -d '{"url":"https://www.youtube.com/watch?v=dQw4w9WgXcQ"}' | head -c 300
echo ""
curl -sS -X POST https://api.fastmediadownload.com/api/media/inspect \
  -H "Content-Type: application/json" \
  -d '{"url":"https://youtu.be/xw4ko4WuI0Y"}'
echo ""
```

Expected for `xw4ko4WuI0Y` after deploy: HTTP `502` with `"code": "platform_bot_verification"`.
Keep ports `8000` and `3000` closed publicly; preserve SELinux, firewall, and SSRF controls.
