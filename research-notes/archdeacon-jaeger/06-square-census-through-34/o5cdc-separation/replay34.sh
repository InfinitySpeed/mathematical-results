#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p n34work; cd n34work
if [[ ! -s w34.gz ]]; then
 curl -fL --retry 3 https://houseofgraphs.org/data/snarks/Generated_graphs.34.04.sn.cyc4.g6.gz -o w34.part
 mv w34.part w34.gz
fi
grep ' w34.gz$' ../inputs.sha256 | sha256sum --strict -c -
for f in solve-stream try-adj verify-wide verify-adj-stream; do g++ -O3 -std=c++17 -fopenmp "../$f.cpp" -o "$f"; done
export OMP_NUM_THREADS=${OMP_NUM_THREADS:-4}
gzip -dc w34.gz | ./solve-stream 4000 | gzip -1 > solved34.gz
gzip -dc solved34.gz | awk '$2=="LIMIT"{print $1;next} $2!="OK"{err=1} END{exit err}' | ./solve-stream 10000000 > retry34.txt
awk '$2!="OK"{err=1} END{exit err}' retry34.txt
gzip -dc w34.gz | ./verify-wide n34 <(gzip -dc solved34.gz) retry34.txt
gzip -dc solved34.gz | awk 'FILENAME==ARGV[1]{retry[$1]=$0;next} $2=="OK"{print;next} $1 in retry{print retry[$1];delete retry[$1];next} {bad=1} END{for(x in retry)bad=1;exit bad}' retry34.txt - | ./try-adj 50000000 | gzip -1 > adj34.gz
gzip -dc adj34.gz | awk '$6!="OK"{err=1} END{exit err}'
gzip -dc w34.gz | ./verify-adj-stream n34 <(gzip -dc solved34.gz) retry34.txt <(gzip -dc adj34.gz)
