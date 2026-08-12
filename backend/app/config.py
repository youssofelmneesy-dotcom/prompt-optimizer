"""Application configuration."""

import os

from dotenv import load_dotenv


load_dotenv()


class Settings:
    """Application settings loaded from environment variables."""

    OPENROUTER_API_KEY: str = os.getenv(
        "OPENROUTER_API_KEY",
        "",
    )

    FRONTEND_URL: str = os.getenv(
        "FRONTEND_URL",
        "http://localhost:5173",
    )

    @property
    def is_configured(self) -> bool:
        """Check whether OpenRouter is configured."""

        return bool(self.OPENROUTER_API_KEY)


settings = Settings()
