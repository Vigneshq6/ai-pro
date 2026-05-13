import React, { useRef, useEffect } from "react";

export default function ChatInput({
  value,
  onChange,
  onSend,
  loading,
  subjectLabel,
  focusTrigger,
}) {
  const textareaRef = useRef(null);

  // Auto-focus whenever a new subject is selected
  useEffect(() => {
    if (focusTrigger) textareaRef.current?.focus();
  }, [focusTrigger]);

  // Auto-grow the textarea height
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "44px";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  }, [value]);

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  }

  const canSend = value.trim().length > 0 && !loading;

  return (
    <div className="input-bar">
      <div className="input-inner">
        <textarea
          ref={textareaRef}
          className="chat-textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Ask a ${subjectLabel} question...`}
          rows={1}
        />
        <button
          className={`send-btn ${canSend ? "active" : "disabled"}`}
          onClick={onSend}
          disabled={!canSend}
          aria-label="Send message"
        >
          ➤
        </button>
      </div>
      <p className="input-hint">Press Enter to send · Shift+Enter for new line</p>
    </div>
  );
}
