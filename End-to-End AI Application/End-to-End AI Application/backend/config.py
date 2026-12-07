import os
from dotenv import load_dotenv

load_dotenv()

APP_NAME = "End-to-End AI Application"

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "sqlite:///./ai_application.db"
)

LLM_API_KEY = os.getenv("LLM_API_KEY", "")