from __future__ import annotations

from fastapi import APIRouter, Request

from app.schemas.media import InspectRequest, InspectResponse

router = APIRouter(prefix="/api/media", tags=["Media"])


@router.post("/inspect", response_model=InspectResponse)
async def inspect_media(payload: InspectRequest, request: Request) -> InspectResponse:
    """Validate URL, detect platform/content type, and return real available formats."""
    await request.app.state.rate_limiter.enforce(request, "inspect")
    return await request.app.state.extractor_engine.inspect(payload.url)
