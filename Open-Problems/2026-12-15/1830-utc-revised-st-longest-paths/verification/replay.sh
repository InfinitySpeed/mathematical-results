#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
for source in check few fastsmall shrink repair; do
  g++ -O3 -march=native -std=c++20 "$source.cpp" -o "$work/$source"
done
for t in {1..7}; do
  "$work/few" "$t" 180000000
  "$work/few" "$t" 180000000 chord
done
for n in {2..15}; do
  "$work/check" small "$n" 100000000 3
  "$work/check" small "$n" 100000000 3 chord
done
"$work/fastsmall" 16 1 pair 100000
"$work/fastsmall" 19 1 pair 120000
for n in {16..19}; do
  "$work/fastsmall" "$n" 35000000
  "$work/fastsmall" "$n" 35000000 pair
done
"$work/few" 8 10000000 chord
"$work/check" upgrade
"$work/check" merge
for d in {1..4}; do "$work/shrink" "$d"; done
for d in {1..4}; do "$work/repair" "$d"; done
