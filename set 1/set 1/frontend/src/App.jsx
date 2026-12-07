import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);

  // Send message to FastAPI
  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message;

    setChats((previous) => [
      ...previous,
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

      setChats((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            data.response ||
            data.answer ||
            data.message ||
            JSON.stringify(data)
        }
      ]);

    } catch (error) {
      setChats((previous) => [
        ...previous,
        {
          role: "assistant",
          content: "Unable to connect to server. Please check your backend."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  // Start new chat
  const newChat = () => {
    setChats([]);
    setMessage("");
  };

  // Clear chat
  const clearChat = () => {
    setChats([]);
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">
          <h1>💬</h1>
          <h2>Chat API</h2>
          <p>Web-Based Chat Interface</p>
        </div>

        <button onClick={newChat}>➕ New Chat</button>
        <button onClick={clearChat}>🗑️ Clear Chat</button>

        <div className="sidebar-footer">
          Powered by
          <br />
          React + FastAPI
        </div>

      </aside>

      {/* Main Chat Section */}
      <main className="chat-container">

        <header className="header">
          <div>
            <h1>Chat API Application</h1>
            <p>Welcome to your intelligent chat interface</p>
          </div>

          <span className="profile">👤</span>
        </header>

        {/* Chat Messages */}
        <section className="chat-messages">

          {chats.length === 0 && (
            <div className="welcome">
              <h2>Welcome to Chat API! 👋</h2>
              <p>How can I help you today?</p>
            </div>
          )}

          {chats.map((chat, index) => (
            <div
              key={index}
              className={`message ${chat.role}`}
            >
              <strong>
                {chat.role === "user" ? "You" : "🤖 Assistant"}
              </strong>

              <p>{chat.content}</p>
            </div>
          ))}

          {loading && (
            <div className="message assistant">
              <strong>🤖 Assistant</strong>
              <p>Typing...</p>
            </div>
          )}

        </section>

        {/* Message Input */}
        <div className="input-area">

          <input
            type="text"
            placeholder="Type your message here..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button
            onClick={sendMessage}
            disabled={loading || !message.trim()}
          >
            {loading ? "Sending..." : "➤ Send"}
          </button>

        </div>

        {/* Features */}
        <div className="features">

          <div className="feature-card">
            💬
            <div>
              <h3>Real-time Chat</h3>
              <p>Send and receive messages</p>
            </div>
          </div>

          <div className="feature-card">
            ⚡
            <div>
              <h3>FastAPI</h3>
              <p>Backend API integration</p>
            </div>
          </div>

          <div className="feature-card">
            🕘
            <div>
              <h3>Chat History</h3>
              <p>Conversation management</p>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}

export default App;