# ◈ SmartSummarizer AI

> A production-quality Document Summarization Platform powered by T5-small (Hugging Face Transformers).

Upload a `.txt` or `.pdf` file → AI generates a concise summary → View stats, copy, or download.

---

## Architecture

```
React Frontend (Vite)   →   Node.js Backend (Express)   →   Python Flask NLP Service
      :5173                        :3001                             :5001
```

---

## Quick Start

### Prerequisites

| Tool    | Version  |
|---------|----------|
| Node.js | ≥ 18     |
| npm     | ≥ 9      |
| Python  | ≥ 3.9    |
| pip     | ≥ 23     |

---

### 1 — NLP Service (Python Flask)

```bash
cd nlp-service
python -m venv venv

# macOS / Linux
source venv/bin/activate

# Windows
venv\Scripts\activate

pip install -r requirements.txt
python app.py
```

> First run downloads ~250 MB T5-small model weights. Subsequent runs are instant.
> Server starts on **http://localhost:5001**

---

### 2 — Backend (Node.js)

```bash
cd backend
npm install
npm run dev      # with nodemon (auto-reload)
# or
npm start        # production
```

> Server starts on **http://localhost:3001**

---

### 3 — Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

> App opens on **http://localhost:5173**

---

## Project Structure

```
smartsummarizer/
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── hooks/          # useSummarizer hook
│   │   ├── utils/          # api.js, fileHelpers.js
│   │   ├── styles/         # globals.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                # Node.js + Express
│   ├── controllers/        # uploadController.js
│   ├── middleware/         # upload.js (Multer)
│   ├── routes/             # upload.js
│   ├── utils/              # textExtractor.js
│   ├── server.js
│   └── package.json
│
└── nlp-service/            # Python Flask
    ├── app.py              # T5-small summarization
    └── requirements.txt
```

---

## API Endpoints

### Node.js Backend

| Method | Path            | Description             |
|--------|-----------------|-------------------------|
| POST   | /api/summarize  | Upload doc, get summary |
| GET    | /api/health     | Health check            |

**POST /api/summarize**

- Body: `multipart/form-data` with field `document` (file)
- Returns: `{ success, filename, filesize, original_text, summary, stats }`

### Flask NLP Service

| Method | Path        | Description          |
|--------|-------------|----------------------|
| POST   | /summarize  | Summarize plain text |
| GET    | /health     | Health check         |

**POST /summarize**

- Body: `{ "text": "..." }`
- Returns: `{ summary, word_count_original, word_count_summary, compression_percentage, ... }`

---

## Features

- **Drag & drop** or browse file upload
- Supports **.txt** and **.pdf** (up to 10 MB)
- **T5-small** transformer for abstractive summarization
- **Long document support** — automatic chunking + multi-pass condensation
- Word count, character count, compression % stats
- **Copy to clipboard** and **Download .txt** buttons
- Tabbed view: AI Summary / Original Text
- Live progress indicator with pipeline stages
- Full error handling at every layer
- Fully responsive mobile design

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Flask server not starting | Ensure Python 3.9+, `pip install -r requirements.txt` inside venv |
| `ECONNREFUSED` on port 5001 | Start the Flask NLP service first |
| PDF text extraction fails | The PDF is likely scanned/image-only — use a text-based PDF |
| Model download slow | T5-small is ~250 MB; only downloads once, then cached in `~/.cache/huggingface` |
| CORS error | Ensure both backend and NLP service are running |
