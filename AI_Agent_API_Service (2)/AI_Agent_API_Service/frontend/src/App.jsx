import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState("Checking...");

  // Check backend API
  const checkAPI = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/");
      if (response.ok) {
        setApiStatus("Connected");
      } else {
        setApiStatus("Error");
      }
    } catch (error) {
      setApiStatus("Disconnected");
    }
  };

  // Send message to AI backend
  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message;

    setChats((prev) => [
      ...prev,
      { role: "user", content: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage
        })
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      setChats((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.response ||
            data.answer ||
            data.message ||
            JSON.stringify(data)
        }
      ]);

      setApiStatus("Connected");

    } catch (error) {
      setChats((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Unable to connect to AI server. Please check your backend."
        }
      ]);

      setApiStatus("Disconnected");

    } finally {
      setLoading(false);
    }
  };

  // Start new chat
  const newChat = () => {
    setChats([]);
    setMessage("");
  };

  // Clear chat history
  const clearChat = () => {
    setChats([]);
  };

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <h1>🧠</h1>
          <h2>AI Agent</h2>
          <p>Intelligent API Service</p>
        </div>

        <button onClick={newChat}>🏠 New Chat</button>
        <button onClick={checkAPI}>🔌 Check API</button>
        <button onClick={clearChat}>🗑️ Clear Chat</button>

        <div className="sidebar-footer">
          Powered by
          <br />
          FastAPI + React
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="chat-container">

        {/* HEADER */}
        <header className="header">

          <div>
            <h1>✨ AI Agent API Service</h1>
            <p>End-to-End Intelligent Assistant</p>
          </div>

          <span className="profile">👤</span>

        </header>

        {/* API STATUS */}
        <div className="api-status">
          <strong>Backend API Status:</strong>
          <span>{apiStatus}</span>
          <button onClick={checkAPI}>Refresh</button>
        </div>

        {/* CHAT AREA */}
        <section className="chat-messages">

          {chats.length === 0 && (
            <div className="welcome">
              <h2>Welcome to AI Agent!</h2>
              <p>Ask anything and get an intelligent response.</p>
            </div>
          )}

          {chats.map((chat, index) => (
            <div
              key={index}
              className={`message ${chat.role}`}
            >
              <strong>
                {chat.role === "user" ? "You" : "🤖 AI Agent"}
              </strong>

              <p>{chat.content}</p>
            </div>
          ))}

          {loading && (
            <div className="message assistant">
              <strong>🤖 AI Agent</strong>
              <p>Thinking...</p>
            </div>
          )}

        </section>

        {/* MESSAGE INPUT */}
        <div className="input-area">

          <input
            type="text"
            placeholder="Ask your AI Agent anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button
            onClick={sendMessage}
            disabled={loading || !message.trim()}
          >
            {loading ? "Wait..." : "➤ Send"}
          </button>

        </div>

        {/* FEATURES */}
        <div className="features">

          <div className="feature-card">
            🌐
            <div>
              <h3>AI Chat</h3>
              <p>Ask questions</p>
            </div>
          </div>

          <div className="feature-card">
            ⚡
            <div>
              <h3>FastAPI</h3>
              <p>Backend service</p>
            </div>
          </div>

          <div className="feature-card">
            💾
            <div>
              <h3>Database</h3>
              <p>Chat storage</p>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}

export default App;