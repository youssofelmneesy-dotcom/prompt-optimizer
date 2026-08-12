"""FastAPI application entry point."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routes.optimize import router as optimize_router

app = FastAPI(
    title="Prompt Optimizer API",
    description="AI-powered prompt optimization service",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(optimize_router)


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "Prompt Optimizer API",
        "docs": "/docs",
        "health": "/api/health"
    }
