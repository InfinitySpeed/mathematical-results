# Replay instructions

Dependencies are Python 3 and, for the full size-20 census, a C++20 compiler and GMP. In this directory:

    g++ -std=c++20 -O3 native.cc -lgmpxx -lgmp -o census
    for r in 4 5 6 7 8 9 10; do ./census 20 "$r" 500000 0 0; done

The last two options are ribbon-only (0 here) and count of already verified ranks to skip (0 here). The recorded larger runs used the interchangeable GMP prefix and guarded native suffix, with overlap. The seven final census ranks are in outcomes.tsv. No capped tail is used. To replay the extra width-four data run ./census 21 4 100000 0 0 and similarly for sizes 22–24. The exact census solver reports FAIL with the diagram and coefficients in case of a failure.

    python census.py
    python validate.py
    python sampled.py
    python sampled-wide.py
    python sampled-ten.py
    python closed.py
    python ulc.py

sampled-wide.py allocates a large menu at high r; the recorded successful parts are r=6 and r=7. sampled-high.py is a rejection sampler for r=8 and r=9; use a time limit before its slow r=10 tail or edit its loop to [8, 9]. sampled-ten.py is a targeted sampler instead for r=10 and additionally tests 240 known real/nonreal products, many with repeated roots. Successful independent tableau and rational-Sturm cross-checks: 238 small shapes, three published failure controls, 780 size-20 samples (160 each at r=4,5, 80 each at r=6,7, 100 each at r=8,9,10), and 160 samples of the size-21 four-row extension. The initial prototype had an incorrect constant sign normalization and its outputs were discarded before the successful Python and C++ runs.
