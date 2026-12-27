#!/usr/bin/env bash
set -euo pipefail
here=$(cd -- "$(dirname -- "$0")" && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
if [ "$#" -gt 0 ]; then
  src=$1
else
  src=$tmp/perfect15
  curl -fL https://arxiv.org/src/0806.2513v3 -o "$tmp/source.tar.gz"
  tar -xOzf "$tmp/source.tar.gz" anc/perfect15 > "$src"
fi
printf '%s  %s\n' 3bcb77324a7770c44f64b785d67d8da0f003113451575e06ca24852c7e5084f3 "$src" | sha256sum -c
base64 -d "$here/perfect-cert.tsv.gz.b64" | gzip -d > "$tmp/cert.tsv"
printf '%s  %s\n' d95d9a7685360e78ef159865868c89c15f45f76066e93c5fbf3827402c0f9be5 "$tmp/cert.tsv" | sha256sum -c
g++ -std=c++20 -O3 "$here/perfect-check.cpp" -o "$tmp/check"
"$tmp/check" "$src" "$tmp/cert.tsv"
if [ "${REPRODUCE:-0}" = 1 ]; then
  g++ -std=c++20 -O3 "$here/perfect.cpp" -o "$tmp/produce"
  "$tmp/produce" "$src" > "$tmp/reproduced.tsv"
  cmp "$tmp/cert.tsv" "$tmp/reproduced.tsv"
fi
python3 "$here/literal.py"
