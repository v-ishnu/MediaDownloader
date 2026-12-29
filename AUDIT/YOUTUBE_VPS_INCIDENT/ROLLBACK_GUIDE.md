# ROLLBACK_GUIDE.md

If any regression occurs after deploying to the VPS:

```bash
cd /www/wwwroot/fastmediadownload
PREV=$(cat /tmp/fmd_prev_commit.txt)
git checkout "$PREV"
systemctl restart fastmediadownload-backend   # or restart in aaPanel Supervisor
curl -sS https://api.fastmediadownload.com/api/health
```

No database migrations, schema changes, or new dependencies were introduced in this fix, so rollback is an instant Git revert + backend restart.
