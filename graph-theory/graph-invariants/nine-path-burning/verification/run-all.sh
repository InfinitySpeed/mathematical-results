#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
g++ -std=c++20 -O3 combined.cpp -o "$work/combined"
mode=${1:-2}
case "$mode" in 1|2) ;; *) echo "Use mode 1 or 2" >&2; exit 2;; esac
for m in $(seq 27 36); do
  "$work/combined" "$m" 78 "$((2*m+76))" "$mode" 512
done
node counts-and-obstructions.js
