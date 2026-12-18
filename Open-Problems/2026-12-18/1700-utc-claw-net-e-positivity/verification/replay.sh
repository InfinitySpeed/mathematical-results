#!/usr/bin/env bash
# From this directory: bash replay.sh /absolute/path/to/nauty2_9_3
set -euo pipefail
S=$(cd "$(dirname "$0")" && pwd)
N=$(cd "$1" && pwd)
W=$(mktemp -d)
trap 'rm -rf "$W"' EXIT
export LC_ALL=C
(
 cd "$N"
 if [ ! -f makefile ]; then ./configure >/dev/null; fi
 make -j2 geng >/dev/null
 for spec in 'PRUNE fhmprune prune' 'PREPRUNE fhmfast fast' 'PREPRUNE fhmlast last'; do
  read -r macro fn src <<< "$spec"
  gcc -O3 -mpopcnt -DMAXN=WORDSIZE -DWORDSIZE=32 "-D$macro=$fn" -I. geng.c \
    "$S/$src.c" gtoolsW.o nautyW1.o nautilW1.o naugraphW1.o schreierW.o naurng.o -o "$W/$src"
 done
)
cd "$W"
g++ -O3 -std=c++20 "$S/census.cpp" -o census
for n in 7 8 9 10; do "$N/geng" -cq "$n" | ./census "$n" all > "unpruned$n.neg"; test ! -s "unpruned$n.neg"; done
for n in 9 10 11; do
 ./prune -cq "$n" > "fixed$n.g6"
 ./fast -cq "$n" > full.g6
 ./last -cq "$n" > last.g6
 cmp "fixed$n.g6" full.g6
 cmp "fixed$n.g6" last.g6
 ./census "$n" all < "fixed$n.g6" > "$n.neg"
 test ! -s "$n.neg"
done
for exe in last fast; do
 mkdir "$exe-run"
 pids=()
 for i in {0..7}; do
  ("./$exe" -cq 12 "$i/8" | tee "$exe-run/$i.g6" | ./census 12 all > "$exe-run/$i.neg"; test ! -s "$exe-run/$i.neg") &
  pids+=("$!")
 done
 for pid in "${pids[@]}"; do wait "$pid"; done
 sort "$exe-run/"*.g6 > "$exe.sorted"
done
cmp last.sorted fast.sorted
./prune -cq 12 | sort > prune.sorted
cmp last.sorted prune.sorted
test "$(wc -l < last.sorted)" -eq 1570272
test "$(uniq last.sorted | wc -l)" -eq 1570272
echo 'df8a6d1dcdb8176933bb626d8f1ee7e40e62819f0c64b5f3cdcbc37953f193a6  last.sorted' | sha256sum -c
cp last.sorted fixed12.g6
python3 "$S/exact.py" fixed9.g6 fixed10.g6 fixed11.g6 fixed12.g6
python3 "$S/weighted.py" fixed9.g6 fixed10.g6 fixed12.g6
"$N/geng" -q 8 > all8.g6
python3 "$S/top.py" all8.g6 fixed10.g6 fixed12.g6
