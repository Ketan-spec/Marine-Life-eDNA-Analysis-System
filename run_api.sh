#!/bin/bash
echo "🚀 Starting Marine Ecoscan API..."
source .venv/bin/activate
uvicorn api:app --reload --host 0.0.0.0 --port 8000
