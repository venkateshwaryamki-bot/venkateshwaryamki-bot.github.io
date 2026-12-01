#!/usr/bin/env bash
# Dictum launcher for macOS / Linux. Creates a private virtualenv on first run.
# Linux also needs PortAudio for the microphone:  sudo apt install libportaudio2 xclip
set -e
cd "$(dirname "$0")"
[ -d .venv ] || python3 -m venv .venv
.venv/bin/python -m pip install -q --disable-pip-version-check -r requirements.txt
exec .venv/bin/python dictum.py "$@"
