import React, { useState, useEffect, useRef } from "react";
import "./App.css";
import { SUBJECTS } from "./constants/subjects";
import { sendToTutor } from "./utils/api";
import SubjectCard from "./components/SubjectCard";
import Message from "./components/Message";
import TypingIndicator from "./components/TypingIndicator";
import ChatInput from "./components/ChatInput";
function getWelcomeMessage(subjectLabel) {
  return `Hi there! 👋 I'm your ${subjectLabel} tutor. I'm here to help you learn, understand, and master concepts at your own pace.\n\nWhat would you like to explore today? Feel free to ask any question — no matter how basic or advanced!`;
}
export default function App() {
  const [selectedSubject, setSelectedSubject] = useState(null); 
  const [messages, setMessages] = useState([]);                 
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);
  function handleSelectSubject(subjectId) {
    const subject = SUBJECTS.find((s) => s.id === subjectId);
    setSelectedSubject(subjectId);
    setMessages([{ role: "assistant", content: getWelcomeMessage(subject.label) }]);
    setInput("");
    setError(null);
    setFocusTrigger((n) => n + 1);
  }
  function handleBack() {
    setSelectedSubject(null);
    setMessages([]);
    setInput("");
    setError(null);
  }
  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;

    const subject = SUBJECTS.find((s) => s.id === selectedSubject);
    const updatedMessages = [...messages, { role: "user", content: text }];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const reply = await sendToTutor(updatedMessages, subject.label);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  if (!selectedSubject) {
    return (
      <div className="select-screen">
        <div className="select-header">
          <span className="emoji">🎓</span>
          <h1>AI Tutor</h1>
          <p>Your personal AI-powered tutor — pick a subject to begin</p>
        </div>

        <div className="subjects-grid">
          {SUBJECTS.map((subject, i) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              onClick={handleSelectSubject}
              animationDelay={i * 80}
            />
          ))}
        </div>
      </div>
    );
  }
  const subject = SUBJECTS.find((s) => s.id === selectedSubject);

  return (
    <div className="chat-screen">
      {/* Header */}
      <header className="chat-header">
        <button className="back-btn" onClick={handleBack} aria-label="Back">
          ←
        </button>
        <div className="header-avatar">🎓</div>
        <div className="header-info">
          <div className="title">AI Tutor — {subject.label}</div>
          <div className="status">
            <span className="status-dot" />
            Online and ready to help
          </div>
        </div>
        <span className="header-subject-icon">{subject.icon}</span>
      </header>

      {/* Messages */}
      <main className="messages-area">
        <div className="messages-inner">
          {messages.map((msg, i) => (
            <Message key={i} msg={msg} />
          ))}

          {loading && <TypingIndicator />}

          {error && (
            <div className="error-banner">⚠️ {error}</div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input */}
      <ChatInput
        value={input}
        onChange={setInput}
        onSend={handleSend}
        loading={loading}
        subjectLabel={subject.label}
        focusTrigger={focusTrigger}
      />
    </div>
  );
}
