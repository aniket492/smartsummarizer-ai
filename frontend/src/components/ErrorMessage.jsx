import React from "react";
import "./ErrorMessage.css";

export default function ErrorMessage({ message, onDismiss }) {
  if (!message) return null;
  return (
    <div className="error-msg" role="alert" aria-live="assertive">
      <span className="error-msg__icon">⚠</span>
      <span className="error-msg__text">{message}</span>
      {onDismiss && (
        <button className="error-msg__dismiss" onClick={onDismiss} aria-label="Dismiss error">
          ✕
        </button>
      )}
    </div>
  );
}
