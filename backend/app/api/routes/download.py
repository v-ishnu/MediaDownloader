from __future__ import annotations

from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse

from app.schemas.download import DownloadCreatedResponse, DownloadRequest, JobStatusResponse
from app.utils.helpers import build_content_disposition

router = APIRouter(prefix="/api/media", tags=["Download"])


@router.post("/download", response_model=DownloadCreatedResponse, status_code=202)
async def start_download(payload: DownloadRequest, request: Request) -> DownloadCreatedResponse:
    """Enqueue a background download/conversion job for a validated public media URL."""
    await request.app.state.rate_limiter.enforce(request, "download")
    return await request.app.state.download_service.enqueue(
        payload.url,
        format_id=payload.format_id,
        conversion=payload.conversion,
        item_index=payload.item_index,
        image_role=payload.image_role,
    )


@router.get("/status/{job_id}", response_model=JobStatusResponse)
async def get_job_status(job_id: str, request: Request) -> JobStatusResponse:
    """Return current processing status and download token once ready."""
    await request.app.state.rate_limiter.enforce(request, "poll")
    return await request.app.state.download_service.get_status(job_id)


@router.get("/file/{token}")
async def download_file(token: str, request: Request) -> StreamingResponse:
    """Stream the processed media file using an opaque temporary download token."""
    await request.app.state.rate_limiter.enforce(request, "poll")
    storage = request.app.state.storage
    artifact = await storage.get_file(token)

    headers = {
        "Content-Disposition": build_content_disposition(artifact.filename),
        "Content-Length": str(artifact.size_bytes),
        "Cache-Control": "no-store, private",
        "X-Content-Type-Options": "nosniff",
    }
    return StreamingResponse(
        storage.stream_file(artifact.file_path, artifact=artifact),
        media_type=artifact.mime_type,
        headers=headers,
    )
