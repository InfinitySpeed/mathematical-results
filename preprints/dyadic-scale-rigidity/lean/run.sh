#!/bin/sh
set -eu
cd "$(dirname "$0")"
lean --version
for f in EGLiteralThreeScale.lean EGSignedOverlap.lean; do
  lean "$f"
done
