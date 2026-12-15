#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
node audit.mjs
node literal.mjs
node factor-check.mjs
node raw-small-check.mjs
g++ -std=c++20 -O3 tree.cpp -lgmpxx -lgmp -o "$tmp/tree"
"$tmp/tree" < saturation-trees.txt
if [[ "${1:-}" == '--full' ]]; then
 for exe in count reverse signed signed_reverse; do
  g++ -std=c++20 -O3 "$exe.cpp" -o "$tmp/$exe"
 done
 while read -r n h s states value; do
  expected="$n $h $s $states $value"
  [[ "$("$tmp/count" "$h" "$states" "$s")" == "$expected" ]]
  [[ "$("$tmp/reverse" "$h" "$states" "$s")" == "$expected" ]]
 done < counts.tsv
 while read -r n h s states k value; do
  expected="$n $h $s $states $k $value"
  [[ "$("$tmp/signed" "$h" "$states" "$s" "$k")" == "$expected" ]]
  [[ "$("$tmp/signed_reverse" "$h" "$states" "$s" "$k")" == "$expected" ]]
 done < signed.tsv
 echo 'Two-direction full finite replay complete.'
fi
