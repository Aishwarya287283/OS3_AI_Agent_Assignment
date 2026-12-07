from sqlalchemy import Column, Integer, String, Text
from database import Base


class Chat(Base):
    _tablename_ = "chats"

    id = Column(Integer, primary_key=True, index=True)
    user_message = Column(Text, nullable=False)
    ai_response = Column(Text, nullable=False)