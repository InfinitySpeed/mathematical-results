# The strict dyadic Reinhardt perimeter gap

2026-12-21, 21:30 UTC occurrence. See [literature and scope](STATE-OF-THE-ART.md), [proof and outcome](RESULT.md), [ledger](hypotheses.md) and [rounds](iterations.md). Four stages: 20 assessed, 30 deferred. Global 128-vertex perimeter remains open. In particular no construction beyond Petkov's is claimed.

Verification (Python 3 with mpmath; C++17 for finite filters):

    cd verification
    python check.py
    python grid.py 128 > grid.txt
    g++ -O3 -std=c++17 split.cc -o split
    g++ -O3 -std=c++17 split-y.cc -o split-y
    ./split 128 4 < grid.txt
    ./split-y 128 4 < grid.txt

The two full 128 jobs are run serially and use memory for about 20.7 million tuple entries at the largest profile. The smaller independent public-witness check takes a two-column integer file transcribed from the 65 pairs in Petkov's published Appendix (not bundled); invoke with python replay-public.py your-transcription.txt. Each input must encode the exact published integer, without pagination or line-number artifacts.
