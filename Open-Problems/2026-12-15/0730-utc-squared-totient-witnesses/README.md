# Squared-totient witnesses beyond the first two exceptions

For every input up to **1,250,000**, there is a positive m such that n+m divides phi(n)^2+phi(m)^2. In that interval the only failures of m≤n² are **33 and 482,254**, the two already certified by Ashtekar and Kapre. This branch adds a certified contiguous **767,746-input extension**; it does not decide existence beyond the finite range.

We also prove that for almost every prime p, every witness is larger than p^(1−epsilon) for any fixed epsilon>0. More generally the lower bound is near the largest prime factor of almost every integer. The proof, a complete decision for any prescribed smooth-witness class, and the exact calculation a(986339)=80,986,193 are in [RESULT.md](RESULT.md).

* [Dated prior-art gate](STATE-OF-THE-ART.md)
* [Fifty-hypothesis ledger](hypotheses.md)
* [Positive sparse certificate](verification/witnesses.tsv.gz.b64)

## Replay

From the `verification` directory, with a C++17 compiler and Python 3 plus GNU coreutils `factor`:

```sh
c++ -O3 -std=c++17 scan.cpp -o scan
./scan 482255 520000 2000000 > initial.tsv
./scan 520001 1000000 2000000 > second.tsv
./scan 1000001 1250000 2000000 > third.tsv
python3 verify.py witnesses.tsv.gz.b64 initial.tsv second.tsv third.tsv
python3 checks.py
python3 smooth.py
c++ -O3 -std=c++17 minimum.cpp -o minimum
c++ -O3 -std=c++17 tree.cpp -o tree
./minimum 986339 80986193
./tree 986339 80986193
```

The scanner may take several minutes on one CPU. The verifier regenerates the dense totient values with a linear sieve and recomputes sparse totients from exact prime factors instead of trusting candidate files. The sparse certificate is a gzip-compressed, Base64-wrapped ASCII file containing sorted n and m integer pairs. Its digest and expected counts are in the result. The public earlier table is not duplicated. `discover.py` is optional, uses SymPy for search only, and is not required for verification; use its final fourth argument `bounded` to impose n².
