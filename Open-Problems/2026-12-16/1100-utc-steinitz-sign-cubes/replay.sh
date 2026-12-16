#!/usr/bin/env bash
set -euo pipefail
# Separate exact backends. No optional higher-dimensional timeout runs.
python3 -m pip install --target ./libs PyNormaliz==2.24 Py4ti2==0.5.1
for d_z in "4 0" "3 1" "5 0"; do
 PYTHONPATH=libs python3 hilbert.py $d_z
 PYTHONPATH=libs python3 four.py $d_z
 python3 order.py $d_z
done
node geometry.js
node buffer.js
c++ -O3 -std=c++20 eight.cpp -o eight
./eight 6 7
c++ -O3 -std=c++20 eight-alt.cpp -o eight-alt
./eight-alt
