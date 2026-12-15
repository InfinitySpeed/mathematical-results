#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
python3 symbolic.py
node symbolic-second.js
python3 raw.py
for tool in grammar all-dump second-dump; do
  "${CXX:-g++}" -O3 -std=c++17 "$tool.cpp" -o "$tmp/$tool"
done
for h in $(seq 2 11); do
  a=$((1<<(h-1))); n=$((2*h+1)); t=$((5*a+2))
  out=$("$tmp/grammar" "$n" "$t" "$((h-1))" "$((h+1))")
  echo "$out"
  python3 - "$h" "$out" <<'PY'
import sys
h=int(sys.argv[1]); A=2**(h-1); parts=sys.argv[2].split()
assert int(parts[5])==5*A-4, parts
m=[0,0,0]
for k in (3*A,4*A-3,5*A-3):m[k%3]=k
assert list(map(int,parts[-3:]))==m,parts
PY
done
for n in 3 5 7 9 11 13 15 17 19; do
  "$tmp/all-dump" "$n" --dump 2>"$tmp/A.txt"
  "$tmp/second-dump" "$n" --dump 2>"$tmp/B.txt"
  cmp "$tmp/A.txt" "$tmp/B.txt"
  test "$(wc -l < "$tmp/A.txt")" -eq $((3*((1<<(n-1))-1)))
done
