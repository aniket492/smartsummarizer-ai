import React, { useState } from "react";
import { downloadTextFile, formatNumber } from "../utils/fileHelpers";
import "./Results.css";

export default function Results({ result, onClear }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("summary"); // "summary" | "original"

  if (!result) return null;

  const { filename, summary, original_text, stats } = result;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = summary;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const baseName = filename?.replace(/\.[^.]+$/, "") || "document";
    downloadTextFile(summary, `${baseName}_summary.txt`);
  };

  const STAT_CARDS = [
    {
      label: "Original",
      value: formatNumber(stats.word_count_original),
      unit: "words",
      color: "var(--ink)",
    },
    {
      label: "Summary",
      value: formatNumber(stats.word_count_summary),
      unit: "words",
      color: "var(--sage)",
    },
    {
      label: "Compressed",
      value: `${stats.compression_percentage}%`,
      unit: "reduction",
      color: "var(--gold)",
    },
    {
      label: "Characters",
      value: formatNumber(stats.char_count_original),
      unit: "original",
      color: "var(--text-secondary)",
    },
  ];

  return (
    <div className="results" role="region" aria-label="Summary results">
      {/* File badge */}
      <div className="results__file-badge">
        <span className="results__file-icon">
          {filename?.endsWith(".pdf") ? "📕" : "📄"}
        </span>
        <span className="results__file-name">{filename}</span>
        <span className="results__done-badge">✓ Done</span>
      </div>

      {/* Stat row */}
      <div className="results__stats">
        {STAT_CARDS.map((s) => (
          <div key={s.label} className="stat-card">
            <span className="stat-card__value" style={{ color: s.color }}>
              {s.value}
            </span>
            <span className="stat-card__label">{s.label}</span>
            <span className="stat-card__unit">{s.unit}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="results__tabs">
        <button
          className={`results__tab ${activeTab === "summary" ? "results__tab--active" : ""}`}
          onClick={() => setActiveTab("summary")}
        >
          ✦ AI Summary
        </button>
        <button
          className={`results__tab ${activeTab === "original" ? "results__tab--active" : ""}`}
          onClick={() => setActiveTab("original")}
        >
          Original Text
        </button>
      </div>

      {/* Content panel */}
      <div className="results__panel">
        {activeTab === "summary" && (
          <div className="results__summary">
            <p className="results__text">{summary}</p>
            <div className="results__actions">
              <button
                className="btn btn--primary"
                onClick={handleCopy}
                aria-label="Copy summary"
              >
                {copied ? "✓ Copied!" : "⎘ Copy"}
              </button>
              <button
                className="btn btn--secondary"
                onClick={handleDownload}
                aria-label="Download summary"
              >
                ↓ Download .txt
              </button>
            </div>
          </div>
        )}

        {activeTab === "original" && (
          <div className="results__original">
            <p className="results__text results__text--mono">{original_text}</p>
          </div>
        )}
      </div>

      {/* Clear button */}
      <button className="results__clear" onClick={onClear}>
        ✕ Clear results &amp; start over
      </button>
    </div>
  );
}
