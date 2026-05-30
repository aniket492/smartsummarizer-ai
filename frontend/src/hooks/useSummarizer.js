import { useState, useCallback } from "react";
import { summarizeDocument } from "../utils/api";
import { validateFile } from "../utils/fileHelpers";

export function useSummarizer() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(""); // "uploading" | "extracting" | "summarizing" | "done"

  const selectFile = useCallback((selectedFile) => {
    setError(null);
    setResult(null);
    setProgress(0);
    setStage("");

    const { valid, error: validationError } = validateFile(selectedFile);
    if (!valid) {
      setError(validationError);
      return false;
    }

    setFile(selectedFile);
    return true;
  }, []);

  const submit = useCallback(async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setProgress(0);
    setStage("uploading");

    try {
      setProgress(10);

      const data = await summarizeDocument(file, (uploadPct) => {
        setProgress(uploadPct);
        if (uploadPct >= 50) setStage("extracting");
      });

      setProgress(70);
      setStage("summarizing");

      // Brief pause so the user sees the stage label
      await new Promise((r) => setTimeout(r, 400));
      setProgress(95);

      setResult(data);
      setStage("done");
      setProgress(100);
    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.message ||
        "Something went wrong. Please try again.";
      setError(message);
      setStage("");
    } finally {
      setLoading(false);
    }
  }, [file]);

  const reset = useCallback(() => {
    setFile(null);
    setResult(null);
    setError(null);
    setLoading(false);
    setProgress(0);
    setStage("");
  }, []);

  return { file, result, error, loading, progress, stage, selectFile, submit, reset };
}
