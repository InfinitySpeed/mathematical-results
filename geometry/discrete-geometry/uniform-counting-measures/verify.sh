#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
node signed-shifts-check.js
node prime-index-check.js
node permutation-check.js

