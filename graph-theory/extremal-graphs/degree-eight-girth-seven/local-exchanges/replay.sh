#!/bin/bash
set -euo pipefail
python near755_verify.py remove-*.txt
for t in two three shared reversed; do g++ -O3 -std=c++20 "$t.cpp" -o "$t"; done
for t in two three shared; do
  "./$t" remove-10.txt 4 6 7 8 9 11 candidate10.txt
  "./$t" remove-32.txt 1 13 17 21 25 29 candidate32.txt
  "./$t" remove-33.txt 2 14 18 22 26 30 candidate33.txt
  "./$t" remove-34.txt 3 15 19 23 27 31 candidate34.txt
done
./reversed remove-10.txt 4 6 7 8 9 11 unused
./reversed remove-32.txt 1 13 17 21 25 29 unused
./reversed remove-33.txt 2 14 18 22 26 30 unused
./reversed remove-34.txt 3 15 19 23 27 31 unused
