#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C OMP_NUM_THREADS=3
[[ $# = 1 ]] || { echo "Usage: bash replay.sh WORK_DIRECTORY_FROM_ORDER_41_RELAXED_REPAIR_REPLAY" >&2; exit 2; }
src="$(cd "$(dirname "$0")" && pwd)"
previous="$(realpath "$1")"
work="$(mktemp -d)"
echo "Replay working directory: $work"
cd "$work"
echo "4faddaef5956de093093fa76b171027f0f59faf9a725f8d3c4990703d2732301  $previous/candidate41.txt" | sha256sum -c
g++ -O3 -march=native -std=c++17 "$src/expand-near.cpp" -o expand-near
g++ -O3 -march=native -std=c++17 -fopenmp -I"$previous/lemon-src" "$src/compact-shuffle.cpp" -o compact-shuffle
cp "$previous/marks.txt" empty
test ! -s empty
"$previous/slack-probe" "$previous/upper.dual" empty 41 "$previous/candidate41.txt" > hot.txt
./expand-near "$previous/upper.dual" empty 41 empty empty "$previous/candidate41.txt" 1024 hot.txt > near.add
mkdir shuffled
(cd shuffled; ORIENT_ORDER=3 ORIENT_SEED_OFFSET=1 ../compact-shuffle 7 41 ../empty)
ulimit -s 131072
cat "$previous/candidate41.txt" near.add shuffled/last-omissions.txt | "$previous/repair" 41 > candidate41-shuffled.txt
sha256sum -c "$src/witness.sha256"
"$previous/check-witness-double-tiled" 41 0011 4 2 < candidate41-shuffled.txt
"$previous/independent" 41 candidate41-shuffled.txt 0011
