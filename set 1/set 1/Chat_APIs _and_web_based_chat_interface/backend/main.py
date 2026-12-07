from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel

import models
from database import engine, get_db

# Create database tables
models.Base.metadata.create_all(bind=engine)

# Create FastAPI application
app = FastAPI(
    title="Chat API",
    description="Web-Based Chat Interface",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request schema
class ChatRequest(BaseModel):
    message: str


# Home API
@app.get("/")
def home():
    return {
        "message": "Chat API Backend Running Successfully"
    }


# Send chat message
@app.post("/chat")
def chat_api(
    request: ChatRequest,
    db: Session = Depends(get_db)
):

    user_message = request.message

    # Basic response for testing
    ai_response = (
        f"Hello! You said: {user_message}. "
        "Welcome to the Chat API application."
    )

    # Save chat in database
    new_chat = models.ChatHistory(
        user_message=user_message,
        ai_response=ai_response
    )

    db.add(new_chat)
    db.commit()
    db.refresh(new_chat)

    return {
        "id": new_chat.id,
        "user_message": new_chat.user_message,
        "response": new_chat.ai_response,
        "timestamp": new_chat.timestamp
    }


# Get chat history
@app.get("/history")
def get_chat_history(db: Session = Depends(get_db)):

    chats = db.query(models.ChatHistory).order_by(
        models.ChatHistory.id.desc()
    ).all()

    return {
        "total_chats": len(chats),
        "history": [
            {
                "id": chat.id,
                "user_message": chat.user_message,
                "response": chat.ai_response,
                "timestamp": chat.timestamp
            }
            for chat in chats
        ]
    }


# Delete chat history
@app.delete("/history")
def clear_chat_history(db: Session = Depends(get_db)):

    db.query(models.ChatHistory).delete()
    db.commit()

    return {
        "message": "Chat history deleted successfully"
    }