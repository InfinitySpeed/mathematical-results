#!/bin/sh
set -eu
cd "$(dirname "$0")"
lean --version
for f in EGLiteralGeometry.lean EGSignedOverlap.lean EGQuotientTrail.lean; do
  lean "$f"
done
