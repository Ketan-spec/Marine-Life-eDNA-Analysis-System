#!/bin/bash
# Helper script to run the Marine Biodiversity Dashboard

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Activate virtual environment and run streamlit
echo "🌊 Starting Marine Ecoscan AI..."
"$SCRIPT_DIR/.venv/bin/python" -m streamlit run "$SCRIPT_DIR/dashboard.py"
