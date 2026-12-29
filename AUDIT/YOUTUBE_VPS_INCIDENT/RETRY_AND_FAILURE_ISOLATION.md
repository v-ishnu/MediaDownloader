# RETRY_AND_FAILURE_ISOLATION.md

- **Retry hygiene**: Lowered `retries` and `extractor_retries` in `BasePlatformExtractor._base_ydl_opts()` from `2` to `1`. Bot-verification and private/members-only errors are logged with `retryable=False`.
- **Job isolation**: Each job runs inside its own `asyncio.Task` guarded by `try/except` in `DownloadService._run_job()`. A single failed YouTube job cleans up its own `job_dir` and marks only its own `JobRecord` as `FAILED` without affecting concurrent jobs or the worker process.
- **Concurrency & limits**: Bounded by `asyncio.Semaphore(max_concurrent_jobs)` and `max_queue_size`.
- **Temp cleanup**: `TempStorage.cleanup_expired()` skips artifacts with `active_streams > 0`.
