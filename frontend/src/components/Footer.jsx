import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">◈</span>
          <span className="footer__name">SmartSummarizer AI</span>
        </div>
        <p className="footer__note">
          Built with React · Node.js · Python Flask · Hugging Face T5-small.
          No data is stored. All processing is local.
        </p>
        <p className="footer__copy">© {new Date().getFullYear()} SmartSummarizer AI</p>
      </div>
    </footer>
  );
}
