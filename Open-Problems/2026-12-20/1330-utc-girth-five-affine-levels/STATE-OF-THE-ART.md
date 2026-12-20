# Baseline (2026-12-20, before local experiments)

Target: improve the rigorously known lower constant for \(\liminf_{n\to\infty} ex(n,\{C_3,C_4\})/z(n,C_4)\), or certify obstructions in the affine level method. It is not a request to re-solve Erdős #573.

- [Nagy, arXiv:2612.27630v1, Theorems 1.3–1.4 and §§2–3](https://arxiv.org/html/2612.27630v1) proves the opposite conjecture of Allen–Keevash–Sudakov–Verstraëte and refutes the original asymptotic. The all-orders factor is (164/175)(70/67)^(3/2), approximately 1.000784. It uses five levels, two left, three right, and t=7 blocks. The published upper limit remains sqrt(2); the optimal constant is not determined.
- [Ma–Yang, Forum Math. Sigma 13 (2025), e154](https://doi.org/10.1017/fms.2025.10100) gives a lower-order improvement of order n^(5/4), not a positive factor beyond Nagy's.
- [Howe–Huffman–Kohlmeyer–Kruer, Hexagon 2611.00749v1](https://hexagonmath.org/2611.00749v1) gives a factor near 1.000045 on a sparse subsequence; a later independently checked Marshall variant is reported near 1.000097. Neither matches the all-orders scope.
- [Public problem register](https://www.erdosproblems.com/573) and searches under the Nagy title, the exact all-orders constant, triangle/four-cycle extremal number and affine-level variants did not surface a better all-orders factor during this gate. This is a bounded literature check, not an absolute priority claim.

A successful result must preserve the absence of both triangles and four-cycles, and distinguish an all-orders lower bound from a single finite graph or subsequence. The branch index does not already contain this target. No experiments have run at this commit.
