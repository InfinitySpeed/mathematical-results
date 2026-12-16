#!/usr/bin/env bash
set -euo pipefail
GENG=${GENG:-geng}
c++ -O3 -std=c++20 unequal-orbit-replay.cpp -o unequal-orbit-replay
c++ -O3 -std=c++20 unequal-orbit-geng-alt.cpp -o unequal-orbit-geng-alt
for n in {2..13}; do
 "$GENG" -q -c -f "$n" | ./unequal-orbit-replay "$n" 3
 "$GENG" -q -c -f "$n" | ./unequal-orbit-replay "$n" 33
done
for n in {3..13}; do
 "$GENG" -q -c -f -d2 "$n" | ./unequal-orbit-replay "$n" 4
 "$GENG" -q -c -f -d2 "$n" | python3 unequal-orbit-degree-four.py "$n"
done
for n in 3 5 7 9 11 13 15 17; do
 "$GENG" -q -c -f -d2 -D3 "$n" | ./unequal-orbit-replay "$n" 0
 "$GENG" -q -c -f -d2 -D3 "$n" | ./unequal-orbit-geng-alt "$n" 3 "$n"
done
node unequal-orbit-path-audit.js
