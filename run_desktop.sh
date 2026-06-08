#!/bin/bash
# Helper script to run the Marine Biodiversity 3D Desktop App

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Activate virtual environment and run the app
echo "🌊 Starting Marine Ecoscan 3D (PyQt6 + Rerun)..."
"$SCRIPT_DIR/.venv/bin/python" "$SCRIPT_DIR/marine_app.py"
