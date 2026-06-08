#!/bin/bash
# Helper script to run the 2D XGBoost Marine Dashboard

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "🌊 Starting Marine Ecoscan AI (2D + XGBoost)..."
"$SCRIPT_DIR/.venv/bin/python" "$SCRIPT_DIR/marine_app_2d.py"
