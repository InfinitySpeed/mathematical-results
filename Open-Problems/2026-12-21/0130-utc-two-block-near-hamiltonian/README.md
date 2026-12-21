# Two-block cycles beyond Hamiltonian digraphs

## State of the art verified before testing: 2026-12-21 01:30 UTC occurrence

Let k >= l >= 1, s=k+l. A two-block cycle C(k,l) is the union of two simple internally disjoint directed paths with identical endpoints and lengths at least k and l. Colour the underlying simple graph of a finite simple strongly connected digraph; opposite arcs are allowed. The open target is the bound s-1 for s>=6 beyond Hamiltonian digraphs. This is not a claim that the original full range is true: the strong Hamiltonian tournament T5* disproves (4,1).

- [Addario-Berry, Havet and Thomassé, JCTB 97 (2007), 620–626](https://www.sciencedirect.com/science/article/pii/S0095895606001109), original question; the theorem on two-block paths is distinct.
- [Kim, Kim, Ma and Park, JGT 88 (2018), doi:10.1002/jgt.22232](https://doi.org/10.1002/jgt.22232), general upper bound 2(2k-3)(k+2l-1); Hamiltonian s-colour bound and (s-1)-degeneracy.
- [Zheng, Lu, Wang and Chen, arXiv:2607.08664v3, 17 Dec 2026](https://arxiv.org/html/2607.08664v3), Problem 1.1 and Theorems 1.4, 1.6. Strong general bound 2k+3l+132 for l>=2,s>=6 (use min with the quadratic); exact Hamiltonian bound s-1 and underlying (s-2)-degeneracy for s>=6. Hamiltonian tournaments of size s-1 are sharp examples. Lemma 2.1 converts adjacent ends of two disjoint directed paths into a two-block cycle without shortening either arm. Sections 3–5 explain why cutting long directed cycles is not automatically a sharp colouring reduction.
- [Benhocine–Wojda, cited as reference 2 and Theorem 1.1 in v3](https://arxiv.org/html/2607.08664v3#Thmtheorem1): exact two-block cycles in tournaments, including the 5- and 6-vertex exceptions.
- [Hamiltonian *paths*, Mathematics 14 (2026), 1248](https://www.mdpi.com/2227-7390/14/8/1248): separate s+2 bound without the same strong connectivity condition. [El Joubbeh et al., Discrete Mathematics 346, 113209](https://doi.org/10.1016/j.disc.2022.113209), earlier Hamiltonian cycle comparisons.

Searches checked the author names, forbidden-subdivision formulation, near-Hamiltonian / circumference / dominating-cycle variants, and earlier research index. Initial target: obtain a rigorous sharp extension to non-Hamiltonian graphs via a small surplus over s or by structural extension out of a large directed cycle; quantify the gap, and do not claim new global bound unless it beats both public upper bounds. No result or priority claim at this stage.

## Outcome of the four rounds

- [Proofs and exact scope](RESULT.md): for k>=l>=2, s>=6, the general bound is 2k+N+min(k+l-1,2l+6,l+134), with N=0 for l=2 and N=2l-2 otherwise. The l=1 bound is 2k+min(k,8) for k>=5. Take the minimum with any older applicable bound.
- The sharp conjectured conclusion holds up to order s+1 for arbitrary s>=6 and up to order 8 when s=6, using the elementary critical reduction and finite join check.
- In a C(k,1)-free digraph, every directed cycle of length >=3k-5 induces an outerplanar underlying graph; explicit examples show the threshold is sharp.
- [Register](hypotheses.md): 25 assessed, 25 deferred. [Reproducible checks](verification/check.js): two independent 262,144-orientation checks, 32,768 tournaments, and separate circular controls. The number of tested orientations is not doubled by replays. The original sharp unrestricted conjecture is not resolved.

Post-proof novelty search covered the explicit 2k+10 regime, eight-vertex formulation and 3k-5 outerplanarity threshold. No identical claim was located in the cited primary sources. Ingredients from v3 are credited; no first-proof priority guarantee.
