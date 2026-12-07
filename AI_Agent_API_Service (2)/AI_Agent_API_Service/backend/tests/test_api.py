from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_home():
    r = client.get("/")
    assert r.status_code == 200


def test_chat_missing_body():
    r = client.post("/chat", json={})
    assert r.status_code == 422
    
    

def test_chat_valid():
    r = client.post("/chat", json={"message": "hello"})
    assert r.status_code == 200
    assert "ai_response" in r.json()