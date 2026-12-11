#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p inputs
for c in cap-mixed verify-both pentagon-pure verify-pent-pure; do g++ -O3 -std=c++17 -fopenmp "$c.cpp" -o "$c"; done
for n in 10 18 20 22 24 26 28 30; do
 z=; if (( n == 30 )); then z=.gz; fi
 f="g$n.g6$z"
 if [[ ! -s inputs/"$f" ]]; then
   curl -fL --retry 3 "https://houseofgraphs.org/data/snarks/Generated_graphs.$n.05.sn.cyc4.g6$z" -o "inputs/$f.part"
   mv "inputs/$f.part" "inputs/$f"
 fi
done
(cd inputs; sha256sum -c ../inputs.sha256)
export OMP_NUM_THREADS=${OMP_NUM_THREADS:-4}
{ cat inputs/g{10,18,20,22,24,26,28}.g6; gzip -dc inputs/g30.g6.gz; } > graph-stream.g6
./cap-mixed 40000 < graph-stream.g6 | gzip -1 > cap-cert.gz
./verify-both < graph-stream.g6 <(gzip -dc cap-cert.gz)
./pentagon-pure 80000 < graph-stream.g6 | gzip -1 > pent-cert.gz
./verify-pent-pure < graph-stream.g6 <(gzip -dc pent-cert.gz)
