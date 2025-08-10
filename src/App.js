import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your AI English coach. Start by saying or typing something.", sender: "ai" },
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, started]);

  const addUserMessage = (text) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { text, sender: "user" }]);
    setTimeout(() => {
      const reply = generateSimulatedReply(text);
      setMessages((m) => [...m, { text: reply, sender: "ai" }]);
    }, 900);
  };

  const send = () => {
    addUserMessage(input);
    setInput("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") send();
  };

  const generateSimulatedReply = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes("how") || lower.includes("what") || lower.includes("why")) {
      return "Good question — try to rephrase it concisely. Would you like a grammar check or an example answer?";
    }
    if (lower.length < 20) {
      return "Nice short sentence — try adding one more detail to practice more.";
    }
    return "Well said! A minor suggestion: try shorter clauses to make the sentence clearer.";
  };

  const startVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser. Use Chrome.");
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const spoken = e.results[0][0].transcript;
      setInput(spoken);
    };
    rec.onerror = () => {
      alert("Voice input failed. Try again.");
    };
    rec.start();
  };

  return (
    <div className="app-root">
      {/* Navbar */}
      <header className="nav">
        <div className="brand">
          <div className="logo-dot" aria-hidden />
          <span className="brand-text">TalkAI</span>
        </div>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container">
        <section className="hero">
          <h1>Boost your English confidence — speak naturally with AI</h1>
          <p className="hero-sub">
            Practice conversations, get grammar tips, and improve pronunciation.
            Start a quick session and get instant feedback.
          </p>
          {!started ? (
            <div className="hero-actions">
              <button className="primary" onClick={() => setStarted(true)}>Start Practicing</button>
              <button className="ghost" onClick={() => { setStarted(true); setTimeout(()=>addUserMessage("Hello, let's practice!"),300); }}>
                Quick Demo
              </button>
            </div>
          ) : null}
        </section>

        {/* Features Section */}
        <section id="features" className="features-section">
          <h2>Key Features</h2>
          <p className="section-intro">
            TalkAI is packed with tools to make your English practice engaging, fun, and effective.
            Whether you type or speak, you'll get instant feedback that helps you improve.
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">💬</span>
              <h3>Real-time AI Chat</h3>
              <p>Converse naturally with AI and get smart suggestions to enhance your vocabulary and fluency instantly.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🗣️</span>
              <h3>Voice Input & Feedback</h3>
              <p>Practice pronunciation using voice input and receive feedback to make your accent clear and confident.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📚</span>
              <h3>Grammar & Structure Tips</h3>
              <p>Get instant grammar checks and sentence structure improvements for more polished communication.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🌍</span>
              <h3>Anytime, Anywhere</h3>
              <p>Access TalkAI from any device and keep learning on the go — your AI coach is always ready.</p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about-section">
          <h2>About TalkAI</h2>
          <p>
            TalkAI is an AI-powered English learning assistant designed to help learners of all levels improve
            their speaking, listening, and writing skills. Our mission is to make language learning accessible,
            fun, and personalized for everyone.
          </p>
          <ul className="about-list">
            <li>✔ Tailored feedback for every conversation</li>
            <li>✔ Learn at your own pace with interactive AI</li>
            <li>✔ Perfect for students, job seekers, and professionals</li>
            <li>✔ Voice recognition for realistic speaking practice</li>
          </ul>
          <p>
            Whether you’re preparing for an interview, giving a presentation, or chatting with friends,
            TalkAI helps you build confidence and communicate effectively in English.
          </p>
        </section>

        {/* Chat Section */}
        {started && (
          <section className="chat-panel" aria-live="polite">
            <div className="chat-header">
              <div>
                <strong>Live Practice</strong>
                <div className="muted">AI Tutor • English Conversation</div>
              </div>
              <div className="chat-controls">
                <button className="small" onClick={() => { setMessages([{ text: "Hi! I'm your AI English coach. Start by saying or typing something.", sender: "ai" }]); }}>
                  Reset
                </button>
              </div>
            </div>

            <div className="chat-window" role="log">
              {messages.map((m, i) => (
                <div key={i} className={`bubble ${m.sender === "user" ? "bubble-user" : "bubble-ai"}`}>
                  {m.text}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="chat-input">
              <button title="Voice input" className="icon-btn" onClick={startVoice}>🎤</button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type your message or press the mic..."
                aria-label="Type your message"
              />
              <button className="primary" onClick={send}>Send</button>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div>© 2025 TalkAI — Built by you</div>
        <div className="muted">Tip: Use Chrome for best voice support</div>
      </footer>
    </div>
  );
}

export default App;
