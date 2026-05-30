#!/bin/bash
# SmartSummarizer — NLP Service startup script

set -e

cd "$(dirname "$0")/nlp-service"

echo "🐍 Setting up Python NLP service..."

if [ ! -d "venv" ]; then
  echo "📦 Creating virtual environment..."
  python3 -m venv venv
fi

echo "⚡ Activating venv..."
source venv/bin/activate

echo "📚 Installing dependencies..."
pip install -r requirements.txt --quiet

echo "🚀 Starting Flask NLP service on port 5001..."
python app.py
