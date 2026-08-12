"""OpenRouter AI service for prompt optimization."""

import json
import re
from typing import Optional

import httpx

from app.config import settings
from app.schemas.optimize import OptimizeResponse, AnalysisResult


class GeminiService:
    """Service for interacting with OpenRouter API."""

    def __init__(self):
        self.api_url = "https://openrouter.ai/api/v1/chat/completions"

        # Free model
        self.model = "openrouter/free"

        self._configure()

    def _configure(self) -> None:
        """Configure OpenRouter API."""

        if not settings.OPENROUTER_API_KEY:
            raise ValueError("OPENROUTER_API_KEY is not configured")

    def _extract_json(self, text: str) -> Optional[str]:
        """Extract JSON from the AI response."""

        text = text.strip()

        # Markdown JSON block
        json_match = re.search(
            r"```(?:json)?\s*(.*?)\s*```",
            text,
            re.DOTALL,
        )

        if json_match:
            return json_match.group(1).strip()

        # Find JSON object
        start = text.find("{")
        end = text.rfind("}")

        if start != -1 and end != -1 and end > start:
            return text[start : end + 1].strip()

        return text

    def _parse_response(self, text: str) -> dict:
        """Parse and validate AI JSON response."""

        json_str = self._extract_json(text)

        try:
            data = json.loads(json_str)
        except json.JSONDecodeError as e:
            raise ValueError(
                f"Invalid JSON response from AI: {str(e)}\n"
                f"Raw response: {text[:500]}"
            )

        required_fields = [
            "optimized_prompt",
            "score",
            "analysis",
            "improvements",
        ]

        for field in required_fields:
            if field not in data:
                raise ValueError(
                    f"Missing required field in AI response: {field}"
                )

        # Validate score
        score = data.get("score", 50)

        if not isinstance(score, int) or score < 0 or score > 100:
            try:
                score = int(float(score))
            except (ValueError, TypeError):
                score = 50

            data["score"] = max(0, min(100, score))

        # Validate improvements
        improvements = data.get("improvements", [])

        if not isinstance(improvements, list) or not improvements:
            data["improvements"] = [
                "Improved prompt clarity",
                "Added relevant context",
                "Improved output structure",
            ]

        # Validate analysis
        analysis = data.get("analysis", {})

        if not isinstance(analysis, dict):
            analysis = {}

        analysis_fields = [
            "clarity",
            "specificity",
            "context",
            "constraints",
            "output_format",
        ]

        for field in analysis_fields:
            if field not in analysis:
                analysis[field] = "Assessment not available"

        data["analysis"] = analysis

        return data

    async def optimize_prompt(
        self,
        original_prompt: str,
        category: str,
        style: str,
    ) -> OptimizeResponse:
        """Optimize a prompt using OpenRouter."""

        from app.utils.prompts import build_optimization_prompt

        system_prompt = build_optimization_prompt(
            original_prompt,
            category,
            style,
        )

        headers = {
            "Authorization": f"Bearer {settings.OPENROUTER_API_KEY}",
            "Content-Type": "application/json",
        }

        payload = {
            "model": self.model,
            "messages": [
                {
                    "role": "system",
                    "content": (
                        "You are an expert prompt engineer. "
                        "Always return ONLY valid JSON. "
                        "Never use markdown. "
                        "Never add explanations outside the JSON."
                    ),
                },
                {
                    "role": "user",
                    "content": system_prompt,
                },
            ],
            "temperature": 0.3,
        }

        try:
            async with httpx.AsyncClient(timeout=60.0) as client:
                response = await client.post(
                    self.api_url,
                    headers=headers,
                    json=payload,
                )

            if response.status_code != 200:
                raise RuntimeError(
                    f"OpenRouter API error "
                    f"{response.status_code}: "
                    f"{response.text[:1000]}"
                )

            response_data = response.json()

            choices = response_data.get("choices", [])

            if not choices:
                raise ValueError(
                    f"No choices returned from OpenRouter: "
                    f"{response_data}"
                )

            message = choices[0].get("message", {})
            ai_text = message.get("content", "")

            if not ai_text:
                raise ValueError(
                    f"Empty response from OpenRouter: "
                    f"{response_data}"
                )

            parsed = self._parse_response(ai_text)

            return OptimizeResponse(
                original_prompt=original_prompt,
                optimized_prompt=parsed["optimized_prompt"],
                score=parsed["score"],
                analysis=AnalysisResult(
                    **parsed["analysis"]
                ),
                improvements=parsed["improvements"],
                category=category,
                style=style,
            )

        except httpx.HTTPError as e:
            raise RuntimeError(
                f"OpenRouter connection error: {str(e)}"
            )

        except Exception as e:
            raise RuntimeError(
                f"Failed to optimize prompt: {str(e)}"
            )


gemini_service = GeminiService()
