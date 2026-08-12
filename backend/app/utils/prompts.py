"""Prompt building utilities for Gemini AI."""


def build_optimization_prompt(original_prompt: str, category: str, style: str) -> str:
    """Build the system prompt for Gemini to optimize a user prompt."""

    style_instructions = {
        "Professional": "Make the prompt professional, polished, and suitable for business or formal contexts.",
        "Detailed": "Expand the prompt with rich detail, examples, and thorough instructions.",
        "Concise": "Make the prompt brief and to the point while preserving all essential information.",
        "Creative": "Add creative framing, vivid language, and imaginative structure to the prompt.",
        "Structured": "Organize the prompt with clear sections, numbered steps, and logical flow."
    }

    style_desc = style_instructions.get(style, style_instructions["Professional"])

    system_prompt = f"""You are an expert Prompt Engineer with deep knowledge of AI behavior, prompt design patterns, and optimization techniques.

Your task is to analyze and optimize the following user prompt. The prompt category is: {category}. The optimization style is: {style}.

Style instruction: {style_desc}

Analyze the prompt across these dimensions:
1. Clarity - Is the request clear and unambiguous?
2. Specificity - Are requirements, scope, and details specific enough?
3. Context - Is sufficient background information provided?
4. Constraints - Are boundaries, limitations, or rules defined?
5. Output Format - Is the expected output structure or format specified?

Then generate an optimized version that:
- Fixes all identified weaknesses
- Maintains the original intent
- Follows the requested optimization style
- Is ready to use with an AI assistant

IMPORTANT: Return ONLY a valid JSON object with NO markdown formatting, NO code blocks, and NO extra text. The response must be pure JSON matching this exact structure:

{{
  "original_prompt": "the original prompt text",
  "optimized_prompt": "the improved prompt text",
  "score": 78,
  "analysis": {{
    "clarity": "assessment text",
    "specificity": "assessment text",
    "context": "assessment text",
    "constraints": "assessment text",
    "output_format": "assessment text"
  }},
  "improvements": [
    "First improvement made",
    "Second improvement made"
  ]
}}

Rules for the JSON:
- "score" must be an integer between 0 and 100
- "improvements" must be an array of strings (at least 3 items)
- All string values must be properly escaped
- Do NOT wrap the JSON in markdown code blocks
- Do NOT add any text before or after the JSON

Original prompt to optimize:
"""

    return system_prompt + original_prompt
