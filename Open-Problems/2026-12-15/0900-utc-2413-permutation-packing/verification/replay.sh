#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
g++ -std=c++20 -O3 replay_fast.cpp -o "$tmp/fast"
g++ -std=c++20 -O3 replay_direct.cpp -o "$tmp/direct"
g++ -std=c++20 -O3 replay_rotated.cpp -o "$tmp/rotated"
for nv in "16 283" "17 355" "18 451" "19 558" "20 691" "21 835"; do
  read -r n v <<< "$nv"
  if [[ $# -gt 0 && "$1" != "$n" ]]; then continue; fi
  "$tmp/fast" "$n" "$v" 6000000 > "$tmp/fast.log"
  scorer=direct
  if [[ "$n" == 21 && "${PACK_LITERAL21:-0}" == 0 ]]; then scorer=rotated; fi
  "$tmp/$scorer" "$n" "$v" 6000000 > "$tmp/direct.log"
  diff -u "$tmp/fast.log" "$tmp/direct.log"
  tail -n 1 "$tmp/direct.log"
done
node structure.mjs
