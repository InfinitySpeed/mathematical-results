#!/bin/sh
set -eu
cd "$(dirname "$0")"
node split-data.cjs
node fixed-seed.cjs
c++ -O3 -std=c++17 split-l.cpp -o /tmp/carant-split-l
/tmp/carant-split-l > split_l_all.log
c++ -O3 -std=c++17 split-e.cpp -o /tmp/carant-split-e
/tmp/carant-split-e > split_e.log
sed 's/const int P=257/const int P=263/' split-e.cpp > split-e-263.cpp
c++ -O3 -std=c++17 split-e-263.cpp -o /tmp/carant-split-e-263
/tmp/carant-split-e-263 > split_e_263.log
cmp split_e.log split_e_263.log
grep '^count' split_l_all.log
cat split_e.log
