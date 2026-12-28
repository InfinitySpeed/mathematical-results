#!/bin/sh
set -eu
cd "$(dirname "$0")"
for f in *.lean; do
  echo "Checking $f"
  lean "$f"
done
