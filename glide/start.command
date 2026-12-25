#!/usr/bin/env bash
# Glide launcher for macOS / Linux. Creates a private virtualenv on first run.
set -e
cd "$(dirname "$0")"
[ -d .venv ] || python3 -m venv .venv
# Only go online when a library is missing.
.venv/bin/python -c "import importlib.util as u, sys; sys.exit(not (u.find_spec('pynput') and u.find_spec('qrcode')))" \
  || .venv/bin/python -m pip install -q -r requirements.txt
exec .venv/bin/python glide.py "$@"
