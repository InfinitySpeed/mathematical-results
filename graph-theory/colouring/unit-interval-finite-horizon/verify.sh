#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
root="$PWD"
build="$(mktemp -d)"
trap 'rm -rf "$build"' EXIT
cxx="${CXX:-g++}"
for source in strip_profile strip_literal randomfit; do
  "$cxx" -O3 -std=c++17 "$source.cpp" -o "$build/$source"
done
cd "$build"
./strip_profile 4 6 3 3000000 0 | tee profile.log
grep -q 'result 0 states 1981344 memo 1981344' profile.log
./strip_literal 4 6 3 | tee literal.log
grep -q 'result 0 states 3085517' literal.log
./strip_profile 4 5 2 1000000 0 | tee lower.log
grep -q 'result 1 states 594 memo 594' lower.log
cmp win-full-4-5-2.txt "$root/strategy-4-5-2.txt"
python3 "$root/verify_strategy.py"
python3 "$root/horizonverify.py"
python3 "$root/grundyverify.py"
./randomfit
