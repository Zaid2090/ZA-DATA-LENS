#!/bin/bash
cd "$(dirname "$0")" || exit 1
command -v python3 >/dev/null 2>&1 || { echo "Python 3 is required."; exit 1; }
echo "ZA DATA LENS — http://127.0.0.1:8768 (Control+C to stop)"
python3 -m http.server 8768 --bind 127.0.0.1
