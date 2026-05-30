import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

const api = axios.create({
  baseURL: API_BASE,
  timeout: 180000, // 3 min for large doc processing
});

/**
 * Upload a document and get a summary.
 * @param {File} file
 * @param {function} onProgress - progress callback (0-100)
 * @returns {Promise<Object>} API response data
 */
export async function summarizeDocument(file, onProgress) {
  const formData = new FormData();
  formData.append("document", file);

  const response = await api.post("/api/summarize", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (e) => {
      if (onProgress && e.total) {
        const pct = Math.round((e.loaded / e.total) * 50); // Upload = 0–50%
        onProgress(pct);
      }
    },
  });

  return response.data;
}

export default api;
