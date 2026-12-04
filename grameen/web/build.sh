#!/usr/bin/env bash
# Bundles src/ into dist/ (classic script, works from file:// inside the Android WebView).
set -euo pipefail
cd "$(dirname "$0")"
[ -d node_modules/three ] || npm install
mkdir -p dist
npx esbuild src/main.js --bundle --format=iife --minify --target=es2019,chrome80 --legal-comments=none --outfile=dist/game.js
cp index.html style.css dist/
echo "Built dist/ ($(du -sh dist | cut -f1))"
