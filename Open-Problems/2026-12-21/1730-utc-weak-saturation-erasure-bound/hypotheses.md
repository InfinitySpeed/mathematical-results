# 17:30 UTC hypothesis ledger

**Four rounds, 18 assessed, 32 not tested.** Repeated parameter checks below are controls, not additional hypotheses.

| ID | Stage and actual disposition |
|---|---|
| 01 | Status gate: an apparent tree-cycle conjecture is already addressed by arXiv:2612.19879 and 2609.00944; abandoned before experimentation. Not included in the 18. |
| 02 | Round 1: reduce weak additions to sole-crossing erasures with all unused vertices omitted; exact. |
| 03 | Round 1: use moving-side rank-one annihilator for up to j omitted vertices; exact. |
| 04 | Round 1: use common symmetric kernel to bound total row rank; exact. |
| 05 | Round 1: test reachability of equality without fixed part sizes, via joined clique and independent vertices; exact. |
| 06 | Round 1: construct alternative proof through an exterior-square dependence; exact. |
| 07 | Round 2: identify the inequality comparison for the unbalanced published upper bound, leading to the strict cutoff; exact. |
| 08 | Round 2: compare the two-omission lower bounds by symbolic subtraction; exact. |
| 09 | Round 2: check the smallest contradictory pair at j=2 and s=3; 78 lower versus stated 77 upper. |
| 10 | Round 2: reconstruct the §5.1 graph, check zero-edge cuts for initial freeness; at (3,11,2) freeness passes. |
| 11 | Round 2: check whether a different greedy order finishes the same graph; exhaustive monotone closure stalls with 30 edges. |
| 12 | Round 3: replace cut masks by bridge tests after omitted vertices and residual component subset sum; the five shared controls agree. |
| 13 | Round 3: check generic-rank gate arithmetically using explicit distinct field coordinates; 90 full and 90 sharp examples. |
| 14 | Round 3: reverse-generate independently legal arbitrary-width erasures; 520 graphs pass the row independence check. |
| 15 | Round 3: hypothesize grouping a complete multipartite witness around any target edge; the same lower bound follows. |
| 16 | Round 4: keep initial target-freeness while constructing a replacement upper estimate using a clique and independent hubs; explicit argument and two finite replays. |
| 17 | Round 4: use a reverse sparse greedy process driven by residual zero cuts in three instances; exact witnesses, weaker than target cap. |
| 18 | Round 4: compare whether the sharper target 42 was ever attained at (3,11,2); no, best greedy complement 35, weaker than the simple 37-edge complement. |
| 19 | Round 4: check whether the argument automatically settles the balanced conjecture; it does not, the constants and quantifiers differ. |

Individually parked (not tested): 20 two omitted vertices with s=2; 21 exact 78; 22 exact 79; 23 exact 80; 24 exact 81; 25 exact 82; 26 t-s equal to the cutoff; 27 modular obstruction at cutoff minus one; 28 s=t for j=2; 29 s=t for j=3; 30 j growing with s; 31 different omitted counts within one sequence under a common fixed-side constraint; 32 matched-size multipartite tightness; 33 multipartite equality examples; 34 rational rigidity rank versus generic rank on individual residues; 35 strict strengthening with initial freeness; 36 all minimum strict seeds classified; 37 near-tight complement classification; 38 maximal row bases that are not erasable; 39 a better positive-size cut witness than the rank-one annihilator; 40 a global rank improvement for fixed cut size; 41 certificate for the dominant second-omission split profiles; 42 path-core seed repair; 43 cycle-core seed repair; 44 replacing the broken line in the original construction without altering its size; 45 disjoint component obstructions beyond the rank bound; 46 restricted host graphs; 47 reversed erasure counts with prescribed final girth; 48 optimal witness prefix under isomorphism; 49 proof of exact unbalanced asymptotics beyond the leading rank bound; 50 general corrected upper formula.

**Reproduction:** run `python replay.py` and `python independent.py` in the verification directory. The latter uses a bridge/connected-component search instead of global cut masks and modular matrix elimination. The long j=3 baseline replay may take over one minute. Source prose is paraphrased; see README and RESULT for links.
