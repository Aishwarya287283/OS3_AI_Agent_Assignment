import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message;
    setMessage("");

    setChats((prev) => [
      ...prev,
      { role: "user", content: userMessage }
    ]);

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
        throw new Error("Backend request failed");
      }

      const data = await response.json();

      setChats((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.response || data.answer || data.message || "No response received."
        }
      ]);

    } catch (error) {
      setChats((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Unable to connect to server. Please check your backend."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setChats([]);
    setMessage("");
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">
          <h1>🧠</h1>
          <h2>AI Assistant</h2>
          <p>Chat • Search • Learn</p>
        </div>

        <nav>
          <button onClick={newChat}>🏠 Chat</button>
          <button onClick={() => alert("Web Search coming soon")}>
            🔍 Search Web
          </button>
          <button onClick={() => alert("Document Upload coming soon")}>
            📄 Upload Document
          </button>
          <button onClick={() => alert("Chat History coming soon")}>
            🕘 Chat History
          </button>
          <button onClick={() => alert("AI Assistant Application")}>
            ⓘ About
          </button>
        </nav>

        <div className="sidebar-footer">
          ⚡ Powered by <br />
          FastAPI + React
        </div>

      </aside>

      {/* Main Chat Area */}
      <main className="chat-container">

        <header className="header">
          <div>
            <h1>✨ End-to-End AI Application</h1>
            <p>Your Intelligent Assistant – Ask anything, get smart answers!</p>
          </div>
          <span className="profile">👤</span>
        </header>

        {/* Messages */}
        <section className="chat-messages">

          {chats.length === 0 && (
            <div className="welcome">
              <h2>Welcome to AI Assistant!</h2>
              <p>How can I help you today?</p>
            </div>
          )}

          {chats.map((chat, index) => (
            <div
              key={index}
              className={`message ${chat.role}`}
            >
              <strong>
                {chat.role === "user" ? "You" : "🤖 AI Assistant"}
              </strong>

              <p>{chat.content}</p>
            </div>
          ))}

          {loading && (
            <div className="message assistant">
              <strong>🤖 AI Assistant</strong>
              <p>Thinking...</p>
            </div>
          )}

        </section>

        {/* Message Input */}
        <div className="input-area">

          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />

          <button
            onClick={sendMessage}
            disabled={loading || !message.trim()}
          >
            ➤ Send
          </button>

        </div>

        {/* Feature Cards */}
        <div className="features">

          <div className="feature-card">
            🌐
            <div>
              <h3>Web Search</h3>
              <p>Get latest information</p>
            </div>
          </div>

          <div className="feature-card">
            📄
            <div>
              <h3>Upload Files</h3>
              <p>Ask about your documents</p>
            </div>
          </div>

          <div className="feature-card">
            ⚡
            <div>
              <h3>Chat History</h3>
              <p>View past chats</p>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}

export default App;