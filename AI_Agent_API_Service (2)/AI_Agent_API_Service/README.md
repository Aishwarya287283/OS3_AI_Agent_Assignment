# AI Agent API Service

A FastAPI backend with a React (Vite) chat frontend.

## Setup

### Backend
```
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload
```
API docs: http://127.0.0.1:8000/docs

### Frontend
```
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## API endpoints

| Method | Path  | Description |
|--------|-------|-------------|
| GET    | /     | Health check |
| POST   | /chat | Send `{"message": "hello"}`, returns `user_message` and `ai_response` |

## Run tests
```
cd backend
python -m pytest
```