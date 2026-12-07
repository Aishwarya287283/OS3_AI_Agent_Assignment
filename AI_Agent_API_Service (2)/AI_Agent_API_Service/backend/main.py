from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from agent import get_agent_response

app = FastAPI(title="AI Agent API Service")


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True, 
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request Model
class ChatRequest(BaseModel):
    message: str


# Home API
@app.get("/")
def home():
    return {
        "message": "AI Agent API is running"
    }


# Chat API
@app.post("/chat")
def chat_api(request: ChatRequest):

    response = get_agent_response(request.message)

    return {
        "user_message": request.message,
        "ai_response": response
    }