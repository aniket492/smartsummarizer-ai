import React, { useRef, useState, useCallback } from "react";
import { validateFile, formatBytes, ALLOWED_EXTENSIONS, MAX_FILE_SIZE_MB } from "../utils/fileHelpers";
import "./DropZone.css";

export default function DropZone({ onFileSelect, selectedFile, disabled }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [dragError, setDragError] = useState(null);

  const handleFile = useCallback(
    (file) => {
      setDragError(null);
      const { valid, error } = validateFile(file);
      if (!valid) {
        setDragError(error);
        return;
      }
      onFileSelect(file);
    },
    [onFileSelect]
  );

  const onInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    if (!disabled) setDragging(true);
  };

  const onDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false);
  };

  const openPicker = () => {
    if (!disabled) inputRef.current?.click();
  };

  const hasFile = Boolean(selectedFile);

  return (
    <div
      className={`dropzone ${dragging ? "dropzone--dragging" : ""} ${hasFile ? "dropzone--has-file" : ""} ${disabled ? "dropzone--disabled" : ""}`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onClick={!hasFile ? openPicker : undefined}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label="Upload document"
      onKeyDown={(e) => e.key === "Enter" && openPicker()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".txt,.pdf,text/plain,application/pdf"
        className="visually-hidden"
        onChange={onInputChange}
        disabled={disabled}
      />

      {!hasFile ? (
        <div className="dropzone__empty">
          <div className="dropzone__icon-wrap">
            <span className="dropzone__icon">⬆</span>
          </div>
          <p className="dropzone__headline">
            {dragging ? "Drop it here" : "Drop your document here"}
          </p>
          <p className="dropzone__sub">
            or <span className="dropzone__browse">browse files</span>
          </p>
          <div className="dropzone__meta">
            <span>{ALLOWED_EXTENSIONS.join(", ")} · max {MAX_FILE_SIZE_MB} MB</span>
          </div>
          {dragError && <p className="dropzone__error">{dragError}</p>}
        </div>
      ) : (
        <div className="dropzone__file">
          <div className="dropzone__file-icon">
            {selectedFile.name.endsWith(".pdf") ? "📕" : "📄"}
          </div>
          <div className="dropzone__file-info">
            <p className="dropzone__file-name">{selectedFile.name}</p>
            <p className="dropzone__file-size">{formatBytes(selectedFile.size)}</p>
          </div>
          <button
            className="dropzone__change"
            onClick={(e) => { e.stopPropagation(); openPicker(); }}
            disabled={disabled}
            aria-label="Change file"
          >
            Change
          </button>
        </div>
      )}
    </div>
  );
}
