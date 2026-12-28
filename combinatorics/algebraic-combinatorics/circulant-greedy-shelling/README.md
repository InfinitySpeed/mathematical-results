# Greedy shelling of twisted circulant facet words

Exact verification of the prescribed greedy order at s=16 (43,046,720 facets) and a finite-state obstruction to **all raw uniform contextual lexicographic priorities** at every s≥4. The latter is not a refutation of the adaptive greedy conjecture.

[Proof and results](proof.md) · [Prior work and verification](references.md)

Compile either C++ checker with `g++ -O3 -std=c++17 verify-forward.cpp -o verify` (or `verify-summary.cpp`), then run `./verify 16 1 0`. The finite-state verifier runs with Node.js.