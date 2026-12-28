# PERFORMANCE_REPORT.md

- **Async hygiene**: Blocking `yt-dlp`, DNS resolution, file reads, and ZIP writes run inside `asyncio.to_thread` / `run_in_executor`.
- **Streaming memory bounds**:
  - Downloads stream to clients in `128 KiB` chunks (`STREAM_CHUNK_SIZE`).
  - Images stream directly to disk (`stream_image_to_file`) without buffering entire files in RAM.
  - Multi-image ZIP archives use disk-backed `zipfile.ZipFile(..., ZIP_STORED)` and delete each intermediate image immediately after archiving.
- **Concurrency controls**: Bounded `asyncio.Semaphore(max_concurrent_jobs)` (default 3) and bounded queue (`max_queue_size`, default 20) returning `503 server_busy` when saturated.
- **Frontend bundle**: All 23 tool routes share the common `103 kB` chunk (`2.26 kB` route code, `122 kB` First Load JS).
- **Recommendation**: For multi-worker deployments, move in-memory job tracking and rate-limiting buckets to Redis.
