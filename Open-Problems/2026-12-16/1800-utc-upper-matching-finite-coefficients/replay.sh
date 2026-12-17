#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C
for n in 04 06 08 10 12 14 16 18 20; do
  test -s "cub$n.g6" || curl --fail --location "https://houseofgraphs.org/data/cubics/cub$n.g6" -o "cub$n.g6"
done
sha256sum -c manifest.sha256
g++ -std=c++17 -O3 census20.cpp -o census20
./census20 4 18 18 >small.log
./census20 20 20 20 >twenty.log
cat small.log twenty.log >recomputed-census.log
cmp recomputed-census.log CENSUS.log
python3 small_work.py small.log twenty.log >recomputed-groups.log
cmp recomputed-groups.log GROUPS.log
python3 bip16.py >recomputed-bipartite.log
cmp recomputed-bipartite.log BOUNDARY.log
python3 moments.py >recomputed-moments.log
cmp recomputed-moments.log MOMENTS.log
python3 check_algebra.py >recomputed-algebra.log
cmp recomputed-algebra.log ALGEBRA.log
