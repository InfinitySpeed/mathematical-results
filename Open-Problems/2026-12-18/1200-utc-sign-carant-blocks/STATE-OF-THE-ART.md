# Baseline: the simultaneous sign-block order

Literature gate recorded 18 December 2026, 12:00 UTC, before experiments. The independent target is [Verma, Skew and symmetric Hadamard matrices with a prescribed odd part, arXiv:2612.27940v1](https://arxiv.org/pdf/2612.27940v1#page=15), Problem 6.1 and Lemma 3.2. This is not the ordinary Hadamard conjecture or an individual skew order.

For each integer r≥1 find the least power of two D for which N (skew), E (symmetric), and L1,...,Lr satisfy Lemma 3.2(a)–(c). I+N, E and all Li must have entries ±1; N²=−(D−1)I, E²=DI, Li²=0 and Li Liᵀ+Liᵀ Li=2DI. N and E anticommute; both anticommute with every Li and Liᵀ; distinct block indices anticommute including transposes.

- Table 3.1 / Lemma 3.1 provide a 16×16 tensor seed. Lemma 3.2 builds D=16^r, and the ancillary small-order search establishes exact D=16 at r=1.
- Problem 6.1 gives the exact real relaxation: 2^(r+1) divides D. The commuting projections Qi=Li Liᵀ/(2D) split into 2^r equal even-dimensional joint spaces, via Li+Liᵀ and N. The corresponding construction has sign E,Li but the dense sign condition on I+N is missing. Lemma 4.1 constructs the symmetric-only blocks at 2^(r+1). Neither result meets the full target.
- For r=2 the source therefore certifies 16≤D≤256 (lower bound uses deletion down to r=1); the power-of-two intermediate values 16,32,64,128 are not settled there. No resolution of the exact simultaneous problem or newer version surfaced in searches under the title, problem number, CAR/anticommuting sign blocks, amicable matrices, and the author. This is a dated, non-exhaustive priority gate.
- Progress means a verified improved simultaneous upper or lower bound, or a rigorous new obstruction useful for one. Counterexamples to a special ansatz are not lower bounds on D. Real/rational solutions, constructions missing I+N, and improvements only to symmetric Hadamard orders will not be counted as full solutions.
