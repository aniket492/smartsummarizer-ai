import React from "react";
import "./Loader.css";

const STAGES = [
  { key: "uploading",   label: "Uploading document…",    icon: "⬆" },
  { key: "extracting",  label: "Extracting text…",        icon: "🔍" },
  { key: "summarizing", label: "AI summarizing…",          icon: "✦" },
];

export default function Loader({ stage, progress }) {
  const currentStageIndex = STAGES.findIndex((s) => s.key === stage);
  const currentStage = STAGES[currentStageIndex] || STAGES[0];

  return (
    <div className="loader">
      <div className="loader__spinner">
        <svg viewBox="0 0 48 48" className="loader__ring" aria-hidden="true">
          <circle cx="24" cy="24" r="20" fill="none" strokeWidth="3" className="loader__ring-track" />
          <circle
            cx="24" cy="24" r="20"
            fill="none" strokeWidth="3"
            className="loader__ring-fill"
            style={{
              strokeDasharray: `${2 * Math.PI * 20}`,
              strokeDashoffset: `${2 * Math.PI * 20 * (1 - progress / 100)}`,
            }}
          />
        </svg>
        <span className="loader__icon">{currentStage.icon}</span>
      </div>

      <p className="loader__label">{currentStage.label}</p>
      <p className="loader__progress">{progress}%</p>

      <div className="loader__steps">
        {STAGES.map((s, i) => (
          <div
            key={s.key}
            className={`loader__step ${i < currentStageIndex ? "loader__step--done" : ""} ${i === currentStageIndex ? "loader__step--active" : ""}`}
          >
            <span className="loader__step-dot" />
            <span className="loader__step-name">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
