import React from "react";
import "./Hero.css";

const FEATURES = [
  { icon: "⚡", label: "Instant AI summaries" },
  { icon: "📄", label: "PDF & TXT support" },
  { icon: "🔒", label: "No data stored" },
  { icon: "✦", label: "T5 Transformer model" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg-ornament" aria-hidden="true">
        <span className="orb orb--1" />
        <span className="orb orb--2" />
        <span className="orb orb--3" />
      </div>

      <div className="hero__content">
        <div className="hero__eyebrow">
          <span className="hero__dot" />
          Powered by Hugging Face T5-small
        </div>

        <h1 className="hero__title">
          Turn long documents
          <br />
          <em>into clear insights</em>
        </h1>

        <p className="hero__subtitle">
          Upload any PDF or text file and receive a concise, AI-generated summary
          in seconds. Built on the T5 Transformer — no sign-up required.
        </p>

        <div className="hero__chips">
          {FEATURES.map((f) => (
            <span key={f.label} className="hero__chip">
              <span>{f.icon}</span>
              {f.label}
            </span>
          ))}
        </div>

        <a href="#upload" className="hero__cta">
          Summarize a document
          <span className="hero__cta-arrow">↓</span>
        </a>
      </div>

      <div className="hero__card-preview" aria-hidden="true">
        <div className="preview-card">
          <div className="preview-card__header">
            <span className="preview-card__dot preview-card__dot--r" />
            <span className="preview-card__dot preview-card__dot--y" />
            <span className="preview-card__dot preview-card__dot--g" />
            <span className="preview-card__title">research-paper.pdf</span>
          </div>
          <div className="preview-card__body">
            <div className="preview-line preview-line--full" />
            <div className="preview-line preview-line--full" />
            <div className="preview-line preview-line--md" />
            <div className="preview-line preview-line--full" />
            <div className="preview-line preview-line--sm" />
            <div className="preview-card__divider">
              <span className="preview-card__label">AI Summary</span>
            </div>
            <div className="preview-line preview-line--accent preview-line--full" />
            <div className="preview-line preview-line--accent preview-line--md" />
          </div>
          <div className="preview-card__stats">
            <span>↘ 72% compressed</span>
            <span>340 → 96 words</span>
          </div>
        </div>
      </div>
    </section>
  );
}
