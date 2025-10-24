import os
from pydantic_settings import BaseSettings
from typing import List, Any
from pydantic import AnyHttpUrl, validator

# Ruta fija al .env en la carpeta backend
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ENV_PATH = os.path.join(BASE_DIR, ".env")

print("🧾 Cargando configuración desde:", ENV_PATH)

class Settings(BaseSettings):
    DATABASE_URL: str
    JWT_SECRET: str
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_MINUTES: int = 60
    CORS_ORIGINS: List[AnyHttpUrl] | List[str] = []
    ENV: str = "dev"

    class Config:
        env_file = ENV_PATH
        env_file_encoding = "utf-8"

    @validator("CORS_ORIGINS", pre=True)
    def parse_cors(cls, value: Any):
        if isinstance(value, str):
            return [v.strip() for v in value.split(",")]
        return value

settings = Settings()
