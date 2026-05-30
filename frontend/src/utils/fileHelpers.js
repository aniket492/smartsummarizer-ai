export const ALLOWED_TYPES = ["text/plain", "application/pdf"];
export const ALLOWED_EXTENSIONS = [".txt", ".pdf"];
export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export function validateFile(file) {
  if (!file) return { valid: false, error: "No file selected." };

  const ext = "." + file.name.split(".").pop().toLowerCase();

  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return {
      valid: false,
      error: `Unsupported format "${ext}". Please upload a .txt or .pdf file.`,
    };
  }

  if (file.size === 0) {
    return { valid: false, error: "The file is empty. Please upload a non-empty document." };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `File too large (${sizeMB} MB). Maximum size is ${MAX_FILE_SIZE_MB} MB.`,
    };
  }

  return { valid: true, error: null };
}

export function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

export function formatNumber(n) {
  return n?.toLocaleString() ?? "—";
}

export function downloadTextFile(content, filename) {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
