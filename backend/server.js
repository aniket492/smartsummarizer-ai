const express = require("express");
const cors = require("cors");
const path = require("path");
const uploadRoutes = require("./routes/upload");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Static uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api", uploadRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "SmartSummarizer Backend", port: PORT });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`\n🚀 SmartSummarizer Backend running on http://localhost:${PORT}`);
  console.log(`📡 NLP Service expected at http://localhost:5001\n`);
});
