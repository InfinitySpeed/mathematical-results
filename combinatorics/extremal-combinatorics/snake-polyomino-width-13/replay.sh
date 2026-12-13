#!/usr/bin/env bash
set -euo pipefail
base="$(cd "$(dirname "$0")" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cd "$base"
g++ -std=c++17 -O3 frontier.cpp -o "$tmp/fast"
g++ -std=c++17 -O3 literal_frontier.cpp -o "$tmp/literal"
for name in fast literal; do
  "$tmp/$name" 13 55 6 >"$tmp/$name.log" 2>"$tmp/$name.err"
  grep -Fx 'EQUAL 49 6 48' "$tmp/$name.log"
  grep -Fx 'RAW 766428 68383376' "$tmp/$name.err"
  grep -Fx 'LIVE 472446 30810121 accept=12281' "$tmp/$name.err"
  grep '^V ' "$tmp/$name.log" >"$tmp/$name.values"
  cmp values.txt "$tmp/$name.values"
done
"$tmp/fast" 6 80 20 >"$tmp/six.log" 2>"$tmp/six.err"
grep -Fx 'UP 13 8 30' "$tmp/six.log"
grep -Fx 'V 6 80 302 302' "$tmp/six.log"
python3 brute.py "$tmp/fast"
python3 verify_witnesses.py
