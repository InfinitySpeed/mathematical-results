# Verification

The verification scripts use C++17 (compiler support for unsigned 128-bit integer) and Python 3 standard library. Run in this directory. Fetch the two public inputs from Juenemann's [immutable release tag](https://github.com/totallyunknown/alon-tarsi-orders-code/tree/alon-tarsi-26-v1/p5-closed-form) and verify their SHA-256 digests:

    d10145390feec396d91b0c520847d171f8d1993a480494d930d6af5d13e6b71e  closed_form_polynomials.txt
    d069ba1f9ebcb9ba5e6acf55bcdab45f9637bb13acbf2e88ea0dc11db4ecfe11  ode_coefficients.txt

Run:

```sh
set -eu
g++ -O3 -std=c++17 replay.cpp -o replay
g++ -O3 -std=c++17 p5.cpp -o p5
./replay horner 5 10000 > controls-a.csv
./replay forward 5 10000 > controls-b.csv
cmp controls-a.csv controls-b.csv
./replay cancel 59729 59729 > exceptional.csv
./p5 7 113 > p5-controls.csv
test "$(./p5 4787 4787)" = '4787,0'
./replay horner 1000001 1050000 > extension-a.csv
./replay forward 1000001 1050000 > extension-b.csv
cmp extension-a.csv extension-b.csv
./replay horner 1050001 1200000 > extension2-a.csv
./replay forward 1050001 1200000 > extension2-b.csv
cmp extension2-a.csv extension2-b.csv
./p5 300001 302000 > p5-extension.csv
./p5 302001 330000 > p5-extension2.csv
python3 audit.py
cat extension-a.csv extension2-a.csv > residues-p3.csv
cat p5-extension.csv p5-extension2.csv > residues-p5.csv
sha256sum residues-p3.csv residues-p5.csv
```

Expected output digests:

    e980552ab05255704ed1841f32f3a070aa145b2be988708f812c95d785123b96  residues-p3.csv
    c5ba1c1cb18c93fdb03d21eaf11124edcf76ffc6a82247b5122cf97122a6b3c7  residues-p5.csv

The p+3 CSV columns are p, K6(p), whether the criterion vanishes, and whether a compared p±1 or 2p test already covers the order. The p+5 columns are p and S5(p). All CSVs omit headers for literal replays. The checkers assert exact equality and all computations are integer arithmetic. The p+5 500,000 input cap makes the worst signed 64-bit ODE accumulator smaller than 2^63; it is not a research claim about results beyond 330,000.
