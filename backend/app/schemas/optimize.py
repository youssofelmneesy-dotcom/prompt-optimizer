"""Pydantic schemas for the optimize endpoint."""
from pydantic import BaseModel, Field
from typing import List, Optional


class OptimizeRequest(BaseModel):
    """Request schema for prompt optimization."""
    prompt: str = Field(..., min_length=1, max_length=8000, description="The original prompt to optimize")
    category: str = Field(default="General", description="Prompt category")
    style: str = Field(default="Professional", description="Optimization style")


class AnalysisResult(BaseModel):
    """Analysis breakdown of the prompt."""
    clarity: str = Field(..., description="Assessment of prompt clarity")
    specificity: str = Field(..., description="Assessment of prompt specificity")
    context: str = Field(..., description="Assessment of context provided")
    constraints: str = Field(..., description="Assessment of constraints and boundaries")
    output_format: str = Field(..., description="Assessment of expected output format")


class OptimizeResponse(BaseModel):
    """Response schema for prompt optimization."""
    original_prompt: str
    optimized_prompt: str
    score: int = Field(..., ge=0, le=100, description="Overall quality score")
    analysis: AnalysisResult
    improvements: List[str]
    category: str
    style: str


class HealthResponse(BaseModel):
    """Health check response."""
    status: str
    configured: bool
