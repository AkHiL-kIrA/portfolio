#!/usr/bin/env bash
# Take desktop + phone screenshots of a page with headless Microsoft Edge.
# Usage:  bash .design/shoot.sh [page] [name]
#   page  path relative to the site root (default: index.html)
#   name  file name prefix for the screenshots (default: shot)
# Output: .design/shots/<name>-desktop.png and .design/shots/<name>-phone.png
# Note: phone shots go through .design/phone.html (a 390px iframe), because
# headless Edge cannot make a real window narrower than ~500px.
set -e
PAGE="${1:-index.html}"
NAME="${2:-shot}"
ROOT_WIN="$(cd "$(dirname "$0")/.." && pwd -W)"   # e.g. F:/Akhil/portfolio
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
OUT_WIN="$ROOT_WIN/.design/shots"
mkdir -p "$(cd "$(dirname "$0")" && pwd)/shots"
FLAGS=(--headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=4000)

"$EDGE" "${FLAGS[@]}" --window-size=1440,900 \
  --screenshot="$OUT_WIN/$NAME-desktop.png" "file:///$ROOT_WIN/$PAGE" 2>/dev/null
"$EDGE" "${FLAGS[@]}" --window-size=390,844 \
  --screenshot="$OUT_WIN/$NAME-phone.png" "file:///$ROOT_WIN/.design/phone.html#$PAGE" 2>/dev/null

echo "$OUT_WIN/$NAME-desktop.png"
echo "$OUT_WIN/$NAME-phone.png"
