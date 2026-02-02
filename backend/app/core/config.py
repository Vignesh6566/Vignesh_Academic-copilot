import os
from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "Academic-Copilot"
    API_V1_STR: str = "/api"
    
    # LLM Settings
    OPENAI_API_KEY: Optional[str] = None
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    LLM_MODEL: str = "qwen3:8b" # Using QWEN3 8B model
    
    # Vector DB
    CHROMA_PERSIST_DIRECTORY: str = "../vector_db"
    
    class Config:
        env_file = ".env"

settings = Settings()
