#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
n=${1:-28}
case "$n" in 18|20|22|24|26|28|30|32|34) ;; *) echo "Unsupported order: $n" >&2; exit 2;; esac
adj=${2:-yes}
if [[ "$n" == 34 && "$adj" != no ]]; then
  echo 'Order 34 is supported only with the second argument "no".' >&2
  exit 2
fi
root="$PWD"
mkdir -p work
cd work
for c in solve-stream verify-wide try-adj verify-adj; do
  g++ -std=c++17 -O3 -fopenmp "../$c.cpp" -o "$c"
done
base=https://houseofgraphs.org/data/snarks/Generated_graphs.$n.04.sn.cyc4.g6
if (( n < 30 )); then f=w$n.g6; else f=w$n.gz; base+=.gz; fi
if [[ ! -s "$f" ]]; then curl -fL --retry 3 "$base" -o "$f.part"; mv "$f.part" "$f"; fi
awk -v f="$f" '$2==f { print; found=1 } END { exit !found }' ../inputs.sha256 | sha256sum --strict -c -
get_input() { if (( n < 30 )); then cat "$f"; else gzip -dc "$f"; fi; }
export OMP_NUM_THREADS=${OMP_NUM_THREADS:-4}
get_input | ./solve-stream 4000 | gzip -1 > "base$n.gz"
gzip -dc "base$n.gz" | awk '
  $2=="LIMIT"{print $1;next} $2!="OK"{err=1} END{exit err}
' | ./solve-stream 10000000 > "retry$n.txt"
awk '$2!="OK"{err=1} END{exit err}' "retry$n.txt"
get_input | ./verify-wide "n$n" <(gzip -dc "base$n.gz") "retry$n.txt"
if [[ "$adj" == yes ]]; then
  { gzip -dc "base$n.gz"; cat "retry$n.txt"; } | ./try-adj 50000000 | gzip -1 > "adj$n.gz"
  gzip -dc "adj$n.gz" | awk '$6!="OK"{err=1} END{exit err}'
  get_input | ./verify-adj "n$n" <(gzip -dc "base$n.gz") "retry$n.txt" <(gzip -dc "adj$n.gz")
fi
