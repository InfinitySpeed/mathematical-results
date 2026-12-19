#!/usr/bin/env bash
set -euo pipefail
sourcedir="$(cd "$(dirname "$0")" && pwd)"
d="$(mktemp -d)"
trap 'rm -rf "$d"' EXIT
cd "$d"
while read -r hash url; do
 f="${url##*/}"
 curl -fLsS --retry 1 --max-time 30 "$url" -o "$f"
 printf '%s  %s\n' "$hash" "$f" | sha256sum -c -
done < "$sourcedir/catalogue-sources.txt"
node "$sourcedir/catalogue.mjs" > js.txt
python3 "$sourcedir/catalogue.py" > py.txt
diff -u js.txt py.txt
cat js.txt
