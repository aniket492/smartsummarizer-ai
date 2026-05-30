const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { summarizeDocument } = require("../controllers/uploadController");

// POST /api/summarize - upload document and get summary
router.post("/summarize", (req, res, next) => {
  upload.single("document")(req, res, (err) => {
    if (err) {
      // Multer errors
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({ error: "File too large. Maximum size is 10MB." });
      }
      return res.status(400).json({ error: err.message });
    }
    next();
  });
}, summarizeDocument);

// GET /api/health - backend health check
router.get("/health", (req, res) => {
  res.json({ status: "ok", service: "SmartSummarizer API" });
});

module.exports = router;
