#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
for f in graph-check.js rank-check.js crown-check.js hypergraph-five-check.js gap-graph-check.js generalized-check.js characteristic-screen.js; do
  echo "==== $f"
  node "$f"
done
