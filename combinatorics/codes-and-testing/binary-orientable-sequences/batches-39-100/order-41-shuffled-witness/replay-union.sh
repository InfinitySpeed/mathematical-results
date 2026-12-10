#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C OMP_NUM_THREADS=3
[[ $# = 2 ]] || { echo "Usage: bash replay-union.sh PREVIOUS_REPLAY_DIRECTORY SHUFFLED_REPLAY_DIRECTORY" >&2; exit 2; }
src="$(cd "$(dirname "$0")" && pwd)"
previous="$(realpath "$1")"
shuffled="$(realpath "$2")"
work="$(mktemp -d)"
echo "Replay working directory: $work"
cd "$work"
mkdir core
(cd core; ORIENT_ORDER=2 ORIENT_SEED_OFFSET=1 "$previous/compact" 8 41 "$src/../order-41-capacity/marked-classes.txt")
ulimit -s 131072
cat "$previous/candidate41.txt" "$shuffled/near.add" "$shuffled/shuffled/last-omissions.txt" core/last-omissions.txt | "$previous/repair" 41 > candidate41-union.txt
sha256sum -c "$src/union.sha256"
"$previous/check-witness-double-tiled" 41 0011 4 2 < candidate41-union.txt
"$previous/independent" 41 candidate41-union.txt 0011
