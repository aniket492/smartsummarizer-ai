import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">
          <span className="header__logo" aria-hidden="true">◈</span>
          <span className="header__name">SmartSummarizer</span>
          <span className="header__badge">AI</span>
        </div>
        <nav className="header__nav">
          <a href="#upload" className="header__link">Summarize</a>
          <a href="#how" className="header__link">How it works</a>
          <a
            href="https://huggingface.co/t5-small"
            target="_blank"
            rel="noreferrer"
            className="header__link header__link--accent"
          >
            T5 Model ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
