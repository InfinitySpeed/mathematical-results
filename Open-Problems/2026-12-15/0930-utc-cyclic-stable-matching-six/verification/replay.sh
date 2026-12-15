#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for s in cert_top cert_pairs verify robust; do
 g++ -std=c++20 -O3 "$s.cpp" -o "$tmp/$s"
done
"$tmp/cert_top" "$tmp/gaps.txt" "$tmp/top.cert" > "$tmp/top.log"
"$tmp/cert_pairs" "$tmp/gaps.txt" "$tmp/pair.cert" > "$tmp/pair.log"
"$tmp/verify" "$tmp/top.cert" "$tmp/pair.cert"
"$tmp/robust" > "$tmp/robust.log"
tail -n1 "$tmp/robust.log"
if [[ "${1:-}" == '--independent-js' ]]; then
 node one_list.mjs
 node robust_alt.mjs
fi
