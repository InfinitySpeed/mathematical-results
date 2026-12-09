# Lower bound for type-B two-fault locating-domination on the infinite square grid

Let C be a (1,≤2)-locating-dominating code of type B in the nearest-neighbor square grid. In particular, if A and B are distinct sets of size at most two outside C, then their closed neighborhoods give distinct intersections with C.

The previous published interval is [2/5, 5/11] (Das, Lehtilä, Nandi and Sen, Discrete Mathematics 349, 115311, Theorem 1.4(i), https://doi.org/10.1016/j.disc.2026.115311). This is a lower bound, not a proof of the optimum.

## Local constraints

For distinct fault sets A,B of size at most two, a code must meet A∪B∪(N[A]△N[B]). Indeed, if it avoided that set, both faults would be outside C and their closed neighborhoods would have identical signatures. The eleven pairs in generate.py generate valid clauses by translation and square-grid symmetries; the SAT proof only needs these necessary constraints.

## Charge identity

Use integer units of one eighth. Initially give code vertices 20 units and others none. A code vertex with m>0 non-code neighbors sends 12/m units to each. A non-code vertex with exactly one code neighbor sends one unit to each of its other three neighbors. Transfers are simultaneous; their eligibility depends only on C. Define q(v) to be the final charge minus 8. This is exactly the integer expression in the generator. Code vertices have q=12 or q=0. For a non-code vertex, the incoming terms are the transfers from its code neighbors and its non-code neighbors with exactly one code neighbor. There is no division by zero: a code neighbor of v has at least v as a non-code neighbor. The charge is bounded absolutely by a constant and all transfers are along edges.

The optional nonnegative instance asserts q(0)<0 while enforcing the specified necessary clauses in a radius-three patch. Its UNSAT certificate checks the validity of forbidding negative q in the weighted SAT encoding, independently of any external discharging argument.

## Encoding and averaging

For each center v in the radius-three diamond, enumerate all 2^13 assignments on the radius-two diamond about v. Negative slack is impossible, as certified above. Each positive q forces the first min(q,K+1) of its unary bits true, using monotone implications. A prefix counter enforces at most K true bits in total. Therefore a code with total slack at most K would give a satisfying assignment. The supplied refutation excludes that case.

There are 25 centers in a radius-three diamond. Sum the local inequality over all centers of the square [-R,R]^2. Translation gives 25 times the slack sum over the square, up to O(R) contributions from a constant-width boundary with bounded charges. The charge identity then yields
`20 |C ∩ [-R,R]^2| - 8 (2R+1)^2 >= ((K+1)/25) (2R+1)^2 - O(R)`.
Divide by the area and take the lower limit: density is at least `2/5 + (K+1)/500`. No periodicity or density limit assumption is needed.

## Reproduction

Use Python 3 and drat-trim (https://github.com/marijnheule/drat-trim).
For the certified value of K in RESULT.txt:

    python3 generate.py 3 K yes > weighted.cnf
    python3 local.py 0 0 yes > nonnegative.cnf
    drat-trim nonnegative.cnf nonnegative.drat
    drat-trim weighted.cnf weighted.drat

The included CNFs are the unmodified generator outputs. DRAT proofs were constructed by CaDiCaL 2.1.3 and independently replayed by drat-trim. Hashes and logs are included. This has not been submitted for peer review.
