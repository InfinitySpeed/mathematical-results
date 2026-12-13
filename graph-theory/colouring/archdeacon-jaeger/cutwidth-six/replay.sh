#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cd "$here"
printf '%s  %s
' '9a264a42e2d549a3cfd88fb3be25c5cd2b97c7a2aa8a1ccbf0edb62eda1aca52' 'certificate-bundle.tar.gz' | sha256sum -c -
tar -xzf certificate-bundle.tar.gz -C "$tmp"
cd "$tmp"
g++ -O3 -std=c++17 check.cpp -o check
python3 flatten.py 6 | ./check 6
