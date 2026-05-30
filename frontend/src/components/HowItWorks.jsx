import React from "react";
import "./HowItWorks.css";

const STEPS = [
  {
    num: "01",
    icon: "📄",
    title: "Upload your document",
    desc: "Drag & drop or browse to upload any .txt or .pdf file up to 10 MB.",
  },
  {
    num: "02",
    icon: "🔍",
    title: "Text extraction",
    desc: "The Node.js backend extracts clean text from your file using pdf-parse.",
  },
  {
    num: "03",
    icon: "🤖",
    title: "AI summarization",
    desc: "Text is sent to a Python Flask service running T5-small via Hugging Face Transformers.",
  },
  {
    num: "04",
    icon: "✦",
    title: "Receive your summary",
    desc: "A concise summary is returned with word count, compression ratio, and download options.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="how__inner">
        <div className="how__header">
          <span className="how__eyebrow">The process</span>
          <h2 className="how__title">How it works</h2>
          <p className="how__sub">
            A three-tier architecture: React → Node.js → Python Flask, all running locally.
          </p>
        </div>

        <div className="how__steps">
          {STEPS.map((step, i) => (
            <div key={step.num} className="how__step">
              <div className="how__step-head">
                <span className="how__step-num">{step.num}</span>
                <span className="how__step-icon">{step.icon}</span>
              </div>
              <h3 className="how__step-title">{step.title}</h3>
              <p className="how__step-desc">{step.desc}</p>
              {i < STEPS.length - 1 && (
                <span className="how__step-arrow" aria-hidden="true">→</span>
              )}
            </div>
          ))}
        </div>

        <div className="how__stack">
          {["React + Vite", "Node.js + Express", "Python + Flask", "T5-small (HuggingFace)", "Multer · pdf-parse"].map((t) => (
            <span key={t} className="how__tag">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
