const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");

/**
 * Extract plain text from a .txt or .pdf file.
 * @param {string} filePath - Absolute path to the file
 * @param {string} mimetype - MIME type of the file
 * @returns {Promise<string>} Extracted text
 */
async function extractText(filePath, mimetype) {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".txt" || mimetype === "text/plain") {
    return extractFromTxt(filePath);
  } else if (ext === ".pdf" || mimetype === "application/pdf") {
    return extractFromPdf(filePath);
  } else {
    throw new Error(`Unsupported file type: ${ext}`);
  }
}

async function extractFromTxt(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    if (!content || content.trim().length === 0) {
      throw new Error("The text file is empty.");
    }
    return content.trim();
  } catch (err) {
    if (err.code === "ENOENT") throw new Error("File not found.");
    throw err;
  }
}

async function extractFromPdf(filePath) {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);

    if (!data.text || data.text.trim().length === 0) {
      throw new Error("Could not extract text from the PDF. It may be scanned or image-based.");
    }

    // Clean up whitespace
    const cleaned = data.text
      .replace(/\n{3,}/g, "\n\n")
      .replace(/[ \t]+/g, " ")
      .trim();

    return cleaned;
  } catch (err) {
    if (err.message.includes("Could not extract")) throw err;
    throw new Error("Failed to parse PDF file: " + err.message);
  }
}

/**
 * Delete a file from disk.
 */
function deleteFile(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    console.warn("Warning: Could not delete temp file:", filePath);
  }
}

module.exports = { extractText, deleteFile };
