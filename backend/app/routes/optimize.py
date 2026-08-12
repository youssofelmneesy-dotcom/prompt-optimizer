"""API routes for prompt optimization."""
from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse

from app.schemas.optimize import OptimizeRequest, OptimizeResponse, HealthResponse
from app.services.gemini_service import gemini_service
from app.config import settings

router = APIRouter(prefix="/api", tags=["optimization"])


@router.post("/optimize", response_model=OptimizeResponse)
async def optimize_prompt(request: OptimizeRequest):
    """Optimize a user prompt using Gemini AI."""
    if not settings.is_configured:
        raise HTTPException(
            status_code=503,
            detail="Service not configured. GEMINI_API_KEY is missing."
        )

    if not request.prompt or not request.prompt.strip():
        raise HTTPException(
            status_code=400,
            detail="Prompt cannot be empty"
        )

    if len(request.prompt) > 8000:
        raise HTTPException(
            status_code=400,
            detail="Prompt exceeds maximum length of 8000 characters"
        )

    try:
        result = await gemini_service.optimize_prompt(
            original_prompt=request.prompt.strip(),
            category=request.category,
            style=request.style
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Check API health and configuration status."""
    return HealthResponse(
        status="healthy",
        configured=settings.is_configured
    )
