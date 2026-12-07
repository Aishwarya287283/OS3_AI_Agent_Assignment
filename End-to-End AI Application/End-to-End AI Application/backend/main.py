from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import Base, engine, SessionLocal
from models import ChatHistory
from agent import get_agent_response

Base.metadata.create_all(bind=engine)

app = FastAPI(title="End-to-End AI Application")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    user_message: str
    ai_response: str


@app.get("/")
def home():
    return {"message": "AI Application Running"}


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/chat")
def chat(request: ChatRequest):

    try:
        print("1. Chat API started")

        print("2. User message:", request.message)

        response = get_agent_response(request.message)

        print("3. Groq response received:", response)

        return {
            "status": "success",
            "user_message": request.message,
            "ai_response": response
        }

    except Exception as e:
        import traceback
        traceback.print_exc()

        return {
            "status": "error",
            "error": str(e)
        }


@app.get("/history")
def get_chat_history(db: Session = Depends(get_db)):

    return db.query(ChatHistory).order_by(
        ChatHistory.id.desc()
    ).all()