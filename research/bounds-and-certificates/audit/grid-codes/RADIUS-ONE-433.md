# Certified improvement for (1,≤2)-locating-dominating codes of type B

Let δ denote the lower asymptotic density of a type-B two-fault locating-domination
code on the nearest-neighbor square grid. The new certified lower bound is
δ≥433/1000=43.3%, compared with 54/125=43.2% in the project repository and
2/5=40% in Das, Lehtilä, Nandi and Sen (Discrete Mathematics 349, 115311,
https://doi.org/10.1016/j.disc.2026.115311). The latter gives an upper bound
5/11. This does not settle the optimum. The gain is 0.1 percentage point,
closing 11/248 of the remaining interval to 5/11.

## Local clauses and charge

Any distinct fault sets A,B of size at most two require the code to hit
A ∪ B ∪ (N[A] △ N[B]), or both fault sets would be disjoint from the code
and share the same signature. The eleven templates in local.py provide sound
necessary clauses, copied under translations and all square symmetries.

Give code vertices 20 charge units and all others zero. A code vertex with
m≥1 noncode neighbors sends 12/m units to each. A noncode vertex with exactly
one code neighbor sends one unit to each noncode neighbor. Let q(v) be final
charge minus 8. This is reproduced by q(v,C) in local.py, and uses an integer
value since every denominator is one of 1,2,3,4. The value depends only on
the radius-two diamond. Boundary flux across a square of side 2R+1 is O(R);
hence Σq(v)=20|C∩square|−8|square|+O(R). Let S(v) be the sum of q in the
25-vertex radius-three diamond centered at v. The earlier exact certificates
establish q(v)≥0 and S(v)≥16, and were independently replayed in this audit.

## Additional diagonal constraint and averaging

The new check proves that S(v)≤16 and S(v+(1,1))≤16 cannot both hold. The
window is the union of the two radius-five diamonds, which contains all
relevant radius-two charge neighborhoods. The available necessary clauses are
translated copies of the sound fault templates whose support is fully inside
the window, so every global code induces an assignment satisfying them.

A charge truth table for each of the 32 distinct centers uses all 2^13
assignments to its diamond. Negative charges are excluded by the q≥0 lemma.
A positive charge t forces the first min(t,17) bits of its unary vector true.
Charge centers common to both diamonds share a unary vector. Two independent
prefix counters, with disjoint auxiliary variables, use the same unary bits
where appropriate and cap the total in their respective diamonds at 16.
Thus an actual code that satisfies both numerical inequalities would provide
a SAT model: set each unary vector to its exact charge, and each prefix bit to
what its displayed prefix count indicates. The checked refutation excludes
this possibility. This soundness implication does not require the truth tables
or threshold constraints to be sufficient for global validity.

Integers and S≥16 give S(v)+S(v+(1,1))≥33. Sum this over centers in the square.
Each q far from the boundary is counted exactly 50 times, and the difference
is O(R) because q is bounded and the windows have fixed radius. Therefore
50(20 |C∩square|−8 |square|) ≥33 |square|−O(R), yielding
δ≥(8+33/50)/20=433/1000, with no periodicity assumption.

## Reproduction and versioning

1. Obtain the previous certificate package at
   https://github.com/InfinitySpeed/mathematical-results/tree/main/research/bounds-and-certificates/certificates/Square-Grid-Two-Fault-Codes.zip
   and check its original SHA256SUMS. Independently regenerate its two formulas
   as documented in its README and replay both DRAT proofs.
2. Run `python lower_r1_pair.py 1 1 > regenerated.cnf` in this archive.
   Its input local.py is the unmodified previously published generator.
   Compare SHA-256 to pair11.cnf.
3. Run `drat-trim pair11.cnf pair11.drat`. Independent replay returned
   s VERIFIED (162,778 input clauses; 204,877 lemmas used).

The literature bound remains the primary published comparator. The old 43.2%
and new 43.3% bounds are computer-assisted project results; the latter has
not been submitted or externally accepted.

