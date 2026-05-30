import React from "react";
import "./styles/globals.css";
import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import DropZone from "./components/DropZone";
import Loader from "./components/Loader";
import Results from "./components/Results";
import ErrorMessage from "./components/ErrorMessage";
import Footer from "./components/Footer";

import { useSummarizer } from "./hooks/useSummarizer";

export default function App() {
  const { file, result, error, loading, progress, stage, selectFile, submit, reset } =
    useSummarizer();

  return (
    <div className="app">
      <Header />

      <main>
        <Hero />

        {/* ── Upload Section ── */}
        <section className="upload-section" id="upload">
          <div className="upload-section__inner">
            <div className="upload-section__header">
              <h2 className="upload-section__title">Summarize your document</h2>
              <p className="upload-section__sub">
                Upload a .txt or .pdf file and get an AI-powered summary instantly.
              </p>
            </div>

            {/* Only show uploader if no result yet */}
            {!result && (
              <div className="upload-card">
                <DropZone
                  onFileSelect={selectFile}
                  selectedFile={file}
                  disabled={loading}
                />

                {error && (
                  <ErrorMessage
                    message={error}
                    onDismiss={reset}
                  />
                )}

                {loading ? (
                  <Loader stage={stage} progress={progress} />
                ) : (
                  <button
                    className="upload-card__submit"
                    onClick={submit}
                    disabled={!file || loading}
                    aria-disabled={!file || loading}
                  >
                    {file ? "✦ Generate Summary" : "Select a file first"}
                  </button>
                )}
              </div>
            )}

            {/* Results */}
            {result && <Results result={result} onClear={reset} />}
          </div>
        </section>

        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
}
