import React from "react";
export default function TypingIndicator() {
  return (
    <div className="typing-row">
      <div className="bot-avatar">🎓</div>
      <div className="typing-bubble">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="typing-dot"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}
