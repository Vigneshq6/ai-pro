import React from "react";
export default function Message({ msg }) {
  const isUser = msg.role === "user";

  return (
    <div className={`message-row ${isUser ? "user" : "bot"}`}>
      {!isUser && <div className="bot-avatar">🎓</div>}
      <div className={`bubble ${isUser ? "user" : "bot"}`}>
        {msg.content}
      </div>
    </div>
  );
}
