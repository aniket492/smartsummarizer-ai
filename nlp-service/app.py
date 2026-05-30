from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import T5ForConditionalGeneration, T5Tokenizer
import torch
import logging
import os

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Model loading
MODEL_NAME = "t5-small"
tokenizer = None
model = None

def load_model():
    global tokenizer, model
    logger.info(f"Loading {MODEL_NAME} model...")
    tokenizer = T5Tokenizer.from_pretrained(MODEL_NAME)
    model = T5ForConditionalGeneration.from_pretrained(MODEL_NAME)
    model.eval()
    logger.info("Model loaded successfully.")

def chunk_text(text, max_tokens=512):
    """Split text into chunks that fit within the model's max token limit."""
    words = text.split()
    chunks = []
    current_chunk = []
    current_len = 0

    for word in words:
        token_len = len(tokenizer.encode(word, add_special_tokens=False))
        if current_len + token_len > max_tokens - 10:
            if current_chunk:
                chunks.append(" ".join(current_chunk))
            current_chunk = [word]
            current_len = token_len
        else:
            current_chunk.append(word)
            current_len += token_len

    if current_chunk:
        chunks.append(" ".join(current_chunk))

    return chunks

def summarize_text(text, max_length=150, min_length=40):
    """Summarize text using T5-small model."""
    if not text or len(text.strip()) < 50:
        raise ValueError("Text is too short to summarize (minimum 50 characters).")

    chunks = chunk_text(text)
    summaries = []

    for chunk in chunks:
        input_text = "summarize: " + chunk
        input_ids = tokenizer.encode(
            input_text,
            return_tensors="pt",
            max_length=512,
            truncation=True
        )

        with torch.no_grad():
            output_ids = model.generate(
                input_ids,
                max_length=max_length,
                min_length=min_length,
                length_penalty=2.0,
                num_beams=4,
                early_stopping=True,
                no_repeat_ngram_size=3
            )

        summary = tokenizer.decode(output_ids[0], skip_special_tokens=True)
        summaries.append(summary)

    final_summary = " ".join(summaries)

    # If multiple chunks, do a second pass to condense
    if len(summaries) > 1 and len(final_summary.split()) > 200:
        final_summary = summarize_text(final_summary, max_length=200, min_length=60)

    return final_summary

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "model": MODEL_NAME})

@app.route("/summarize", methods=["POST"])
def summarize():
    try:
        data = request.get_json()
        if not data or "text" not in data:
            return jsonify({"error": "Missing 'text' field in request body"}), 400

        text = data["text"].strip()
        max_length = data.get("max_length", 150)
        min_length = data.get("min_length", 40)

        if not text:
            return jsonify({"error": "Text is empty"}), 400

        if len(text) < 50:
            return jsonify({"error": "Text too short to summarize (minimum 50 characters)"}), 400

        logger.info(f"Summarizing text of length {len(text)} characters...")
        summary = summarize_text(text, max_length=max_length, min_length=min_length)

        word_count_original = len(text.split())
        word_count_summary = len(summary.split())
        compression = round((1 - word_count_summary / word_count_original) * 100, 1) if word_count_original > 0 else 0

        return jsonify({
            "summary": summary,
            "word_count_original": word_count_original,
            "word_count_summary": word_count_summary,
            "compression_percentage": compression,
            "char_count_original": len(text),
            "char_count_summary": len(summary),
        })

    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        logger.error(f"Summarization error: {e}")
        return jsonify({"error": "Internal server error during summarization"}), 500

if __name__ == "__main__":
    load_model()
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port, debug=False)
