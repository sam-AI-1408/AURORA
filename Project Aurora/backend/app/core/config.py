from pydantic import BaseSettings, AnyHttpUrl
from typing import List

class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REFRESH_TOKEN_EXPIRE_DAYS: int = 30
    GOOGLE_OAUTH_CLIENT_ID: str | None = None
    GOOGLE_OAUTH_CLIENT_SECRET: str | None = None
    OPENAI_API_KEY: str | None = None
    GOOGLE_SAFE_BROWSING_API_KEY: str | None = None
    VIRUSTOTAL_API_KEY: str | None = None
    ABUSEIPDB_API_KEY: str | None = None
    PHISHTANK_API_KEY: str | None = None
    NVD_API_KEY: str | None = None
    CORS_ORIGINS: List[AnyHttpUrl] = ['http://localhost:3000']

    class Config:
        env_file = '.env'
        case_sensitive = True

settings = Settings()
