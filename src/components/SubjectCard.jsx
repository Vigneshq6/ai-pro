import React from "react";
export default function SubjectCard({ subject, onClick, animationDelay = 0 }) {
  return (
    <button
      className="subject-card"
      onClick={() => onClick(subject.id)}
      style={{
        background: "#fff",
        border: "2px solid #E5E7EB",
        borderRadius: 16,
        padding: "20px 16px",
        cursor: "pointer",
        textAlign: "center",
        transition: "all 0.2s ease",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        animation: `fadeUp 0.6s ease ${animationDelay}ms both`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(79,70,229,0.18)";
        e.currentTarget.style.borderColor = subject.color;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
        e.currentTarget.style.borderColor = "#E5E7EB";
      }}
    >
      <div style={{ fontSize: 32, marginBottom: 8 }}>{subject.icon}</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: "#374151" }}>
        {subject.label}
      </div>
    </button>
  );
}
