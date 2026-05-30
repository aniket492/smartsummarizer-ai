const axios = require("axios");
const { extractText, deleteFile } = require("../utils/textExtractor");

const NLP_SERVICE_URL = process.env.NLP_SERVICE_URL || "http://localhost:5001";

/**
 * POST /api/summarize
 * Accepts a file upload, extracts text, sends to NLP service, returns summary.
 */
async function summarizeDocument(req, res) {
  const filePath = req.file ? req.file.path : null;

  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded. Please attach a .txt or .pdf file." });
    }

    // Validate file size
    if (req.file.size === 0) {
      deleteFile(filePath);
      return res.status(400).json({ error: "The uploaded file is empty." });
    }

    console.log(`📄 Processing file: ${req.file.originalname} (${req.file.size} bytes)`);

    // Extract text
    let extractedText;
    try {
      extractedText = await extractText(req.file.path, req.file.mimetype);
    } catch (extractErr) {
      deleteFile(filePath);
      return res.status(422).json({ error: extractErr.message });
    }

    if (!extractedText || extractedText.trim().length < 50) {
      deleteFile(filePath);
      return res.status(422).json({
        error: "Document has too little text to summarize (minimum 50 characters).",
      });
    }

    console.log(`✅ Text extracted: ${extractedText.length} characters`);

    // Call NLP Flask service
    let nlpResponse;
    try {
      nlpResponse = await axios.post(
        `${NLP_SERVICE_URL}/summarize`,
        { text: extractedText },
        { timeout: 120000 } // 2-minute timeout for large docs
      );
    } catch (nlpErr) {
      deleteFile(filePath);
      if (nlpErr.code === "ECONNREFUSED") {
        return res.status(503).json({
          error: "NLP service is unavailable. Please ensure the Python Flask server is running on port 5001.",
        });
      }
      const nlpError = nlpErr.response?.data?.error || nlpErr.message;
      return res.status(502).json({ error: `NLP service error: ${nlpError}` });
    }

    const nlpData = nlpResponse.data;

    // Clean up uploaded file
    deleteFile(filePath);

    return res.json({
      success: true,
      filename: req.file.originalname,
      filesize: req.file.size,
      original_text: extractedText,
      summary: nlpData.summary,
      stats: {
        word_count_original: nlpData.word_count_original,
        word_count_summary: nlpData.word_count_summary,
        char_count_original: nlpData.char_count_original,
        char_count_summary: nlpData.char_count_summary,
        compression_percentage: nlpData.compression_percentage,
      },
    });
  } catch (err) {
    deleteFile(filePath);
    console.error("Unexpected error in summarizeDocument:", err);
    return res.status(500).json({ error: "An unexpected server error occurred." });
  }
}

module.exports = { summarizeDocument };
