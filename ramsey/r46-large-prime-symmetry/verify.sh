#!/usr/bin/env bash
# Requires Python >= 3.9, gzip, GNU sha256sum and Lean 4.35.0.
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1
cd "$(dirname "$0")"
lean_command=${LEAN:-lean}
sha256sum -c SHA256SUMS
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for id in p11k3degrees p17k2 n37p37k1 n38p19k2 n39p13k3canonNoCap p7k4degrees; do
  case "$id" in
      n39p13k3canonNoCap) python3 verify_canon39.py "instances/$id.cnf.gz";;
      *) python3 verify_encoding.py "instances/$id.cnf.gz";;
  esac
  gzip -dc "instances/$id.cnf.gz" > "$tmp/problem.cnf"
  gzip -dc "instances/$id.lrat.gz" > "$tmp/proof.lrat"
  "$lean_command" --run VerifyLRAT.lean "$tmp/problem.cnf" "$tmp/proof.lrat"
  printf '%s: verified\n' "$id"
done
